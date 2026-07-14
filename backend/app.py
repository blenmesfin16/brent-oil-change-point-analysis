"""
Flask Backend for Brent Oil Price Dashboard
"""
from pathlib import Path
from flask import Flask, jsonify, request
from flask_cors import CORS
import pandas as pd
import numpy as np
from pathlib import Path

# Initialize Flask app
app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

def load_data():
    """Load Brent oil price data and events data."""
    # Get the project root (where backend folder is)
    project_root = Path(__file__).parent.parent
    
    # Load prices
    price_path = project_root / 'notebooks' / 'BrentOilPrices.csv'
    df = pd.read_csv(price_path)
    
    # Convert Date to datetime
    try:
        df['Date'] = pd.to_datetime(df['Date'], format='%d-%b-%y')
    except:
        try:
            df['Date'] = pd.to_datetime(df['Date'], format='%b %d, %Y')
        except:
            df['Date'] = pd.to_datetime(df['Date'])
    
    df = df.sort_values('Date').reset_index(drop=True)
    
    # Calculate log returns
    df['log_return'] = np.log(df['Price']).diff()
    
    # Load events
    events_path = project_root / 'notebooks' / 'events.csv'
    events = pd.read_csv(events_path)
    events['event_date'] = pd.to_datetime(events['event_date'])
    
    return df, events

# Load data once when server starts
df, events = load_data()

# ------------------- API ENDPOINTS ------------------- #

@app.route('/')
def home():
    """Home endpoint."""
    return jsonify({
        'message': 'Brent Oil Price API',
        'status': 'running',
        'endpoints': {
            '/api/prices': 'Get historical price data',
            '/api/events': 'Get event data',
            '/api/summary': 'Get data summary statistics',
            '/api/change-point': 'Get change point detection results'
        }
    })

@app.route('/api/prices', methods=['GET'])
def get_prices():
    """Get historical price data with optional date filtering."""
    # Get date range parameters
    start_date = request.args.get('start_date')
    end_date = request.args.get('end_date')
    
    # Filter data if dates provided
    if start_date:
        df_filtered = df[df['Date'] >= start_date]
    else:
        df_filtered = df
    
    if end_date:
        df_filtered = df_filtered[df_filtered['Date'] <= end_date]
    
    # Convert to JSON format
    result = df_filtered[['Date', 'Price']].copy()
    result['Date'] = result['Date'].dt.strftime('%Y-%m-%d')
    
    return jsonify({
        'data': result.to_dict('records'),
        'count': len(result)
    })

@app.route('/api/events', methods=['GET'])
def get_events():
    """Get all events or filter by type."""
    event_type = request.args.get('type')
    
    if event_type:
        events_filtered = events[events['event_type'] == event_type]
    else:
        events_filtered = events
    
    result = events_filtered.copy()
    result['event_date'] = result['event_date'].dt.strftime('%Y-%m-%d')
    
    return jsonify({
        'data': result.to_dict('records'),
        'count': len(result)
    })

@app.route('/api/summary', methods=['GET'])
def get_summary():
    """Get summary statistics of the data."""
    summary = {
        'total_records': len(df),
        'date_range': {
            'start': df['Date'].min().strftime('%Y-%m-%d'),
            'end': df['Date'].max().strftime('%Y-%m-%d')
        },
        'price_stats': {
            'mean': round(df['Price'].mean(), 2),
            'median': round(df['Price'].median(), 2),
            'min': round(df['Price'].min(), 2),
            'max': round(df['Price'].max(), 2),
            'std': round(df['Price'].std(), 2)
        },
        'events_count': len(events),
        'events_by_type': events['event_type'].value_counts().to_dict()
    }
    
    return jsonify(summary)

@app.route('/api/change-point', methods=['GET'])
def get_change_point():
    """Get change point detection results using CUSUM method."""
    # Calculate log returns
    y = df['log_return'].dropna().values
    mean_y = np.mean(y)
    
    # CUSUM
    cumsum = np.cumsum(y - mean_y)
    change_idx = np.argmax(np.abs(cumsum))
    
    # Get the actual date
    returns_df = df.dropna(subset=['log_return']).reset_index(drop=True)
    change_date = returns_df['Date'].iloc[change_idx]
    
    # Before and after statistics
    before_mask = returns_df['Date'] < change_date
    after_mask = returns_df['Date'] >= change_date
    
    before_prices = returns_df.loc[before_mask, 'Price']
    after_prices = returns_df.loc[after_mask, 'Price']
    
    before_mean = round(before_prices.mean(), 2)
    after_mean = round(after_prices.mean(), 2)
    price_change = round(after_mean - before_mean, 2)
    percent_change = round((price_change / before_mean) * 100, 2)
    
    # Find events near change point
    events_near = events[
        (events['event_date'] >= change_date - pd.Timedelta(days=90)) &
        (events['event_date'] <= change_date + pd.Timedelta(days=90))
    ]
    
    return jsonify({
        'change_point': {
            'date': change_date.strftime('%Y-%m-%d'),
            'index': int(change_idx)
        },
        'impact': {
            'before_mean': before_mean,
            'after_mean': after_mean,
            'absolute_change': price_change,
            'percent_change': percent_change,
            'direction': 'increase' if price_change > 0 else 'decrease'
        },
        'nearby_events': events_near[['event_date', 'event_name', 'event_type', 'description']].to_dict('records')
    })

@app.route('/api/event-types', methods=['GET'])
def get_event_types():
    """Get list of unique event types."""
    types = events['event_type'].unique().tolist()
    return jsonify({'event_types': types})

# ------------------- RUN SERVER ------------------- #

if __name__ == '__main__':
    print("=" * 60)
    print("Brent Oil Price API Server")
    print("=" * 60)
    print(f"Data loaded: {len(df)} records")
    print(f"Events loaded: {len(events)} events")
    print(f"Date range: {df['Date'].min()} to {df['Date'].max()}")
    print("=" * 60)
    print("\nServer running at: http://localhost:5000")
    print("Available endpoints:")
    print("  - /api/prices")
    print("  - /api/events")
    print("  - /api/summary")
    print("  - /api/change-point")
    print("  - /api/event-types")
    print("=" * 60)
    
    app.run(debug=True, port=5000)