/*
  # Create Contact Submissions Table

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key) - Unique identifier for each submission
      - `name` (text, required) - Sender's full name
      - `email` (text, required) - Sender's email address
      - `company` (text, optional) - Sender's company name
      - `website` (text, optional) - Sender's website URL
      - `message` (text, required) - The message content
      - `created_at` (timestamptz, auto) - Timestamp of submission
  
  2. Security
    - Enable RLS on `contact_submissions` table
    - Add policy for public users to insert their contact submissions
    - Add policy for authenticated admin users to read all submissions

  3. Important Notes
    - Table allows public inserts (no authentication required for form submission)
    - Only authenticated users can read submissions (for admin review)
    - Timestamps are automatically generated on insert
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  website text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read all submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);