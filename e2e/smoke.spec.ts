import { test, expect } from '@playwright/test'

const staticRoutes = ['/', '/about', '/contact', '/tools', '/work', '/notes', '/legal-notice', '/privacy-policy']

test.describe('static routes', () => {
  for (const route of staticRoutes) {
    test(`GET ${route} responds 200 and renders sidebar + footer`, async ({ page }) => {
      const response = await page.goto(route)
      expect(response?.status()).toBe(200)
      // Sidebar name (a link labelled "Nils Lutz")
      await expect(page.getByRole('link', { name: 'Nils Lutz' }).first()).toBeVisible()
      // Contact footer present (sidebar on desktop, below content on mobile)
      await expect(page.locator('footer:visible').first()).toBeVisible()
    })
  }
})

test('robots.txt and sitemap.xml are served', async ({ request }) => {
  const robots = await request.get('/robots.txt')
  expect(robots.status()).toBe(200)

  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.status()).toBe(200)
  expect(await sitemap.text()).toContain('<urlset')
})
