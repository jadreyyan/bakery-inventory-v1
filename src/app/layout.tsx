import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({
  subsets:['latin'],
  variable:'--font-sans'
})


export const metadata: Metadata = {
  title:'Bakery IMS',
  description:'Bakery Inventory Management System',
}


export default function RootLayout({
  children,
}:{
  children:React.ReactNode
}) {

  return (
    <html lang="en">
      <body className={geist.variable}>
        {children}
      </body>
    </html>
  )
}