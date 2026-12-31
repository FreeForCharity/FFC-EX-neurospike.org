import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site.config'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Donation Policy',
  description: `Donation Policy for ${siteConfig.name}`,
  path: '/donation-policy',
})

export default function DonationPolicy() {
  return (
    <main id="main-content" className="ffc-container py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-[var(--font-faustina)] text-[48px] leading-[60px] mb-8">
          Donation Policy
        </h1>

        <div className="prose max-w-none font-[var(--font-lato)] text-[18px] leading-[28px]">
          <p>
            <strong>Effective Date:</strong> January 1, 2024
          </p>

          <h2 className="font-[var(--font-faustina)] text-[32px] leading-[40px] mt-8 mb-4">
            Tax Deductibility
          </h2>
          <p>
            {siteConfig.name} is a qualified 501(c)(3) public charity (EIN: {siteConfig.ein}).
            Donations are tax-deductible to the full extent allowed by law.
          </p>

          <h2 className="font-[var(--font-faustina)] text-[32px] leading-[40px] mt-8 mb-4">
            Use of Donations
          </h2>
          <p>
            Donations support {siteConfig.name}&apos;s mission and the work described on this site,
            including:
          </p>
          <ul>
            <li>Our research and program activities</li>
            <li>The tools, data and infrastructure that work depends on</li>
            <li>Administrative costs necessary to operate our programs</li>
          </ul>

          <h2 className="font-[var(--font-faustina)] text-[32px] leading-[40px] mt-8 mb-4">
            How to Donate
          </h2>
          <p>
            You can make a tax-deductible donation online through our secure giving page on Zeffy
            (0% platform fees — 100% of your donation goes to {siteConfig.name}):
          </p>
          <p>
            <a
              href="https://www.zeffy.com/en-US/donation-form/neurospike-generated-new-paradigms-for-neuroscience-and-medicine"
              className="text-primary underline font-semibold"
              target="_blank"
              rel="noopener noreferrer"
            >
              Donate via Zeffy
            </a>
          </p>
          <p>
            To discuss grant funding, or arrange giving by check or bank wire, please contact us
            directly at{' '}
            <a
              href={`mailto:${siteConfig.contactEmail.replace(' at ', '@')}`}
              className="text-primary underline"
            >
              {siteConfig.contactEmail}
            </a>
            . We will provide instructions and issue an official written receipt for tax purposes.
          </p>

          <h2 className="font-[var(--font-faustina)] text-[32px] leading-[40px] mt-8 mb-4">
            Refund Policy
          </h2>
          <p>
            We generally do not provide refunds for donations. However, if you believe an error has
            occurred, please contact us within 30 days of your donation.
          </p>

          <h2 className="font-[var(--font-faustina)] text-[32px] leading-[40px] mt-8 mb-4">
            Privacy
          </h2>
          <p>
            Donor information is kept confidential and will not be shared with third parties except
            as required by law.
          </p>

          <h2 className="font-[var(--font-faustina)] text-[32px] leading-[40px] mt-8 mb-4">
            Contact Us
          </h2>
          <p>For questions about donations or this policy, please contact us at:</p>
          <p>
            Email:{' '}
            <a
              href={`mailto:${siteConfig.contactEmail.replace(' at ', '@')}`}
              className="text-primary underline"
            >
              {siteConfig.contactEmail}
            </a>
          </p>
        </div>
      </div>
    </main>
  )
}
