-- Axiom Research Labs - Supabase Database Schema

-- 1. Create Services Table
CREATE TABLE IF NOT EXISTS public.services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    short_desc TEXT NOT NULL,
    icon TEXT DEFAULT 'BookOpen',
    rate_per_word NUMERIC(5, 3) NOT NULL DEFAULT 0.15,
    turnaround TEXT NOT NULL DEFAULT '3-7 Days',
    features JSONB DEFAULT '[]'::jsonb,
    popular BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Orders / Project Brief Inquiries Table
CREATE TABLE IF NOT EXISTS public.orders (
    id TEXT PRIMARY KEY,
    client_name TEXT NOT NULL,
    email TEXT NOT NULL,
    discipline TEXT NOT NULL,
    topic TEXT NOT NULL,
    service_id TEXT,
    service_name TEXT,
    word_count INTEGER NOT NULL DEFAULT 3000,
    academic_level TEXT NOT NULL,
    deadline_days INTEGER NOT NULL DEFAULT 7,
    estimated_cost NUMERIC(10, 2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'New',
    notes TEXT,
    attachment_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Testimonials Table
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    author TEXT NOT NULL,
    role TEXT NOT NULL,
    institution TEXT NOT NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5) DEFAULT 5,
    text TEXT NOT NULL,
    field TEXT NOT NULL,
    verified BOOLEAN DEFAULT true,
    approved BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- 5. Create RLS Policies

-- Services: Public read access, Admin write access
CREATE POLICY "Allow public read access on services"
    ON public.services FOR SELECT USING (true);

CREATE POLICY "Allow admin all access on services"
    ON public.services FOR ALL USING (auth.role() = 'authenticated');

-- Orders: Anyone can submit an order (insert), authenticated admin can read/update
CREATE POLICY "Allow public insert on orders"
    ON public.orders FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow admin all access on orders"
    ON public.orders FOR ALL USING (auth.role() = 'authenticated');

-- Testimonials: Public read approved testimonials, authenticated admin all access
CREATE POLICY "Allow public read on approved testimonials"
    ON public.testimonials FOR SELECT USING (approved = true);

CREATE POLICY "Allow public insert testimonials"
    ON public.testimonials FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow admin all access on testimonials"
    ON public.testimonials FOR ALL USING (auth.role() = 'authenticated');

-- 6. Supabase Storage Bucket Setup
INSERT INTO storage.buckets (id, name, public)
VALUES ('research-briefs', 'research-briefs', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Allow public file upload to research-briefs"
    ON storage.objects FOR INSERT
    WITH CHECK (bucket_id = 'research-briefs');

CREATE POLICY "Allow authenticated read on research-briefs"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'research-briefs' AND auth.role() = 'authenticated');
