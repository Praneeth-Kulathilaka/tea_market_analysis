import tabula
import pandas as pd
import numpy as np
import glob
import os

# This is for get the data from the reports and create a model ready dataset. 
# The code is not meant to be run as a script, but rather serves as the data processing, 
# pipeline that was used to create the final CSV dataset for model training.

# Extracting Tables from PDFs
pdf_folder = r'C:\Folders\Uni\Sem 7\ML\ML_Project_Tea_Market_Analysis\raw_reports/*.pdf'
pdf_files = glob.glob(pdf_folder)

all_dataframes = []

print("Starting PDF extraction...")
for file in pdf_files:
    date_str = os.path.basename(file).split('.')[0].replace('report_', '')
    
    try:
        tables = tabula.read_pdf(
            file, pages='all', 
            multiple_tables=True, 
            encoding='latin1'
        )
        
        for df in tables:
            if not df.empty and 'QUOTATIONS LKR' in df.columns.astype(str).tolist() or df.iloc[:, 0].astype(str).str.contains('Westerns|Mediums').any():
                df['Auction_Date'] = pd.to_datetime(date_str, format='%Y_%m_%d')
                all_dataframes.append(df)
                
        print(f"Extracted data from {file}")
        
    except Exception as e:
        print(f"Error reading {file}: {e}")

raw_master_df = pd.concat(all_dataframes, ignore_index=True)

# Data Cleaning & Unpivoting (Melting)
print("Cleaning and reshaping data...")

elevation_col = raw_master_df.columns[0]
raw_master_df.rename(columns={elevation_col: 'Elevation_Region'}, inplace=True)

melted_df = pd.melt(
    raw_master_df, 
    id_vars=['Elevation_Region', 'Auction_Date'], 
    var_name='Tea_Grade', 
    value_name='Raw_Price_String'
)

melted_df['Elevation_Region'] = melted_df['Elevation_Region'].astype(str).str.strip().str.upper()
melted_df['Tea_Grade'] = melted_df['Tea_Grade'].astype(str).str.strip().str.upper()

melted_df = melted_df[~melted_df['Elevation_Region'].isin(['NAN', 'SALE DTE', 'QUOTATIONS LKR'])]

# Target Variable Engineering (Midpoints)

print("Calculating price midpoints...")

def calculate_price_midpoint(price_str):
    price_str = str(price_str).replace(',', '').replace('@', '').strip()
    
    if pd.isna(price_str) or price_str == 'NAN' or price_str == 'N/A' or price_str == '':
        return np.nan
        
    if '-' in price_str:
        parts = price_str.split('-')
        try:
            if parts[1].strip() == '':     # Format "1400-"
                return float(parts[0])
            elif parts[0].strip() == '':   # Format "-1500"
                return float(parts[1])
            else:                          # Format "1400-1500"
                return (float(parts[0]) + float(parts[1])) / 2.0
        except ValueError:
            return np.nan
    else:
        try:                             # Format "1450"
            return float(price_str)
        except ValueError:
            return np.nan

melted_df['Average_Price_LKR'] = melted_df['Raw_Price_String'].apply(calculate_price_midpoint)

clean_df = melted_df.dropna(subset=['Average_Price_LKR']).copy()

# Temporal Feature Extraction
print("Generating time-series features...")

clean_df['Sale_Month'] = clean_df['Auction_Date'].dt.month
clean_df['Sale_Week_Of_Year'] = clean_df['Auction_Date'].dt.isocalendar().week

final_model_df = clean_df.drop(columns=['Auction_Date', 'Raw_Price_String'])

final_model_df = final_model_df[['Elevation_Region', 'Tea_Grade', 'Sale_Month', 'Sale_Week_Of_Year', 'Average_Price_LKR']]

# Export to CSV
output_filename = 'colombo_tea_auction_dataset.csv'
final_model_df.to_csv(output_filename, index=False)

print(f"Success! Final dataset saved as {output_filename}")
print(f"Total model-ready rows generated: {len(final_model_df)}")