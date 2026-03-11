-- AI-First CRM: HCP Interaction Schema
-- Run this in your 'crm_db' PostgreSQL database

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. HCP Table (Healthcare Professionals)
CREATE TABLE IF NOT EXISTS hcp (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    hospital VARCHAR(255),
    specialization VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Interactions Table (Meetings/Calls/Visits)
CREATE TABLE IF NOT EXISTS interactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    hcp_name VARCHAR(255) NOT NULL,
    hospital VARCHAR(255),
    interaction_type VARCHAR(50),
    product_discussed VARCHAR(255),
    notes TEXT,
    summary TEXT,
    next_step_suggestion TEXT,
    follow_up_date DATE,
    sentiment VARCHAR(50) DEFAULT 'Neutral',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexing for fast retrieval
CREATE INDEX idx_hcp_name ON hcp(name);
CREATE INDEX idx_interaction_hcp ON interactions(hcp_name);
