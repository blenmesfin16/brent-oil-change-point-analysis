"""
Inspect the Brent oil prices CSV file to understand its structure.
"""

import pandas as pd
from pathlib import Path

print("=" * 70)
print("INSPECTING BRENT OIL PRICES DATASET")
print("=" * 70)

# Load the data from notebooks folder
file_path = Path("notebooks/BrentOilPrices.csv")

if not file_path.exists():
    print(f"\n❌ File not found at: {file_path}")
    print("Please make sure the CSV file is in the notebooks/ folder")
    exit(1)

print(f"\n✅ File found at: {file_path}\n")

# Read the CSV
df = pd.read_csv(file_path)

print("📊 BASIC INFORMATION")
print("-" * 50)
print(f"Number of rows: {len(df)}")
print(f"Number of columns: {len(df.columns)}")
print(f"Column names: {list(df.columns)}")
print(f"\nData types:")
print(df.dtypes)

print("\n📊 FIRST 5 ROWS")
print("-" * 50)
print(df.head())

print("\n📊 LAST 5 ROWS")
print("-" * 50)
print(df.tail())

print("\n📊 SUMMARY STATISTICS")
print("-" * 50)
print(df.describe())

print("\n📊 CHECKING FOR MISSING VALUES")
print("-" * 50)
print(df.isnull().sum())

print("\n" + "=" * 70)