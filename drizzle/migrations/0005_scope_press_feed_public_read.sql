DROP POLICY IF EXISTS "press_feed: public read" ON public.press_feed;
CREATE POLICY "press_feed: public read of published feed row" ON public.press_feed
  FOR SELECT TO anon, authenticated
  USING (id = 1 AND jsonb_typeof(episodes) = 'array');