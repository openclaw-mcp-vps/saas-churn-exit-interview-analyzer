import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ChurnLens — Analyze Cancellation Reasons to Reduce Churn',
  description: 'Collect and categorize cancellation feedback to identify patterns and suggest retention improvements. Built for SaaS founders and product managers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5c3b14de-12e2-46ba-9fb7-ba988ee94040"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
