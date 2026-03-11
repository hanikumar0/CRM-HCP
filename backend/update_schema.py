
import psycopg2
import os

DATABASE_URL = "postgresql://postgres:Umesh1211@localhost:5432/crm_db"

def run():
    try:
        conn = psycopg2.connect(DATABASE_URL)
        cur = conn.cursor()
        print("Adding missing columns to 'interactions' table...")
        
        columns = [
            ("interaction_date", "DATE"),
            ("interaction_time", "VARCHAR(50)"),
            ("materials_shared", "TEXT")
        ]
        
        for col_name, col_type in columns:
            cur.execute(f"ALTER TABLE interactions ADD COLUMN IF NOT EXISTS {col_name} {col_type};")
            print(f"Verified/Added column: {col_name}")
            
        conn.commit()
        print("Database schema updated successfully!")
        cur.close()
        conn.close()
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    run()
