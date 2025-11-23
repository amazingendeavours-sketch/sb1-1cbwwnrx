/*
  # Fix Contact Submissions RLS Policy

  1. Changes
    - Drop existing restrictive insert policy
    - Create new permissive policy that allows all anonymous inserts
    - Policy allows anyone (including unauthenticated users) to submit contact forms

  2. Security
    - Table remains protected by RLS
    - Anonymous users can only INSERT (cannot read, update, or delete)
    - Authenticated users can still read all submissions
*/

DROP POLICY IF EXISTS "Anyone can submit contact form" ON contact_submissions;

CREATE POLICY "Allow public contact form submissions"
  ON contact_submissions
  FOR INSERT
  TO public
  WITH CHECK (true);