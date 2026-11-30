import { type NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json()

    const emailContent = `
      <div style="font-family: Arial, sans-serif; background-color: #0a1929; padding: 20px;">
        <div style="background-color: #1a2845; padding: 30px; border-radius: 8px; max-width: 600px; margin: 0 auto; border: 1px solid #00d4ff;">
          <h2 style="color: #00d4ff; margin-bottom: 20px; text-align: center;">New Quote Request - Bin Drive Shine</h2>
          
          <div style="margin-bottom: 20px; background-color: #0f1821; padding: 15px; border-radius: 6px;">
            <h3 style="color: #00d4ff; font-size: 14px; margin-bottom: 8px; font-weight: bold;">CUSTOMER INFORMATION</h3>
            <p style="margin: 8px 0; color: #e0e0e0;"><strong>Full Name:</strong> ${formData.fullName}</p>
            <p style="margin: 8px 0; color: #e0e0e0;"><strong>Phone Number:</strong> ${formData.phone}</p>
            <p style="margin: 8px 0; color: #e0e0e0;"><strong>Email Address:</strong> ${formData.email || "Not provided"}</p>
          </div>

          <div style="margin-bottom: 20px; background-color: #0f1821; padding: 15px; border-radius: 6px;">
            <h3 style="color: #00d4ff; font-size: 14px; margin-bottom: 8px; font-weight: bold;">SERVICE DETAILS</h3>
            <p style="margin: 8px 0; color: #e0e0e0;"><strong>Service Address:</strong> ${formData.address}</p>
            <p style="margin: 8px 0; color: #e0e0e0;"><strong>Cleaning Service Requested:</strong> ${formData.service}</p>
            <p style="margin: 8px 0; color: #e0e0e0;"><strong>Preferred Day:</strong> ${formData.day}</p>
            <p style="margin: 8px 0; color: #e0e0e0;"><strong>Preferred Time:</strong> ${formData.time}</p>
          </div>

          <div style="margin-top: 20px; background-color: #00d4ff20; padding: 15px; border-left: 4px solid #00d4ff; border-radius: 4px;">
            <p style="color: #b0b0b0; font-size: 13px; margin: 0;">This quote request was submitted through Bin Drive Shine website. Please contact the customer within 24 hours to confirm the appointment.</p>
          </div>
        </div>
      </div>
    `

    const result = await resend.emails.send({
      from: "noreply@resend.dev",
      to: "max.malenky@icloud.com",
      subject: `New Quote Request from ${formData.fullName}`,
      html: emailContent,
    })

    console.log("[v0] Email sent successfully:", result)

    return NextResponse.json({ success: true, message: "Quote request sent successfully" }, { status: 200 })
  } catch (error) {
    console.error("[v0] Email sending error:", error)
    return NextResponse.json({ success: false, message: "Failed to send quote request" }, { status: 500 })
  }
}
