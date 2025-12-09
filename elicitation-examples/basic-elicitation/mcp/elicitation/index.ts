import { Tool } from "@leanmcp/core";
import { Elicitation } from "@leanmcp/elicitation";

/**
 * Elicitation Examples
 * 
 * Demonstrates how to collect structured user input using @Elicitation decorator.
 * When required fields are missing, the decorator automatically returns a form
 * for the client to display to the user.
 * 
 * HOW IT WORKS:
 * 1. Client calls tool with missing fields
 * 2. @Elicitation intercepts and returns form schema
 * 3. Client displays form to user
 * 4. Client calls tool again with complete data
 * 5. Tool executes normally
 */

// =============================================================================
// EXAMPLE 1: Simple Form Elicitation
// =============================================================================

export class ContactService {
  /**
   * Simple contact form with various field types
   */
  @Tool({ description: "Submit a contact request" })
  @Elicitation({
    title: "Contact Us",
    description: "Please fill out the contact form",
    fields: [
      {
        name: "name",
        label: "Your Name",
        type: "text",
        required: true,
        placeholder: "John Doe"
      },
      {
        name: "email",
        label: "Email Address",
        type: "email",
        required: true,
        placeholder: "john@example.com"
      },
      {
        name: "subject",
        label: "Subject",
        type: "select",
        required: true,
        options: [
          { label: "General Inquiry", value: "general" },
          { label: "Technical Support", value: "support" },
          { label: "Sales", value: "sales" },
          { label: "Partnership", value: "partnership" }
        ]
      },
      {
        name: "message",
        label: "Message",
        type: "textarea",
        required: true,
        placeholder: "How can we help you?",
        validation: {
          minLength: 10,
          maxLength: 1000,
          errorMessage: "Message must be between 10 and 1000 characters"
        }
      },
      {
        name: "priority",
        label: "Priority",
        type: "select",
        options: [
          { label: "Low", value: "low" },
          { label: "Normal", value: "normal" },
          { label: "High", value: "high" }
        ],
        defaultValue: "normal"
      },
      {
        name: "newsletter",
        label: "Subscribe to newsletter",
        type: "boolean",
        defaultValue: false
      }
    ]
  })
  async submitContact(args: {
    name: string;
    email: string;
    subject: string;
    message: string;
    priority?: string;
    newsletter?: boolean;
  }) {
    // This only executes when all required fields are provided
    const ticketId = `TICKET-${Date.now()}`;
    
    return {
      success: true,
      ticketId,
      message: `Thank you ${args.name}! Your ${args.subject} request has been submitted.`,
      details: {
        email: args.email,
        priority: args.priority || "normal",
        subscribedToNewsletter: args.newsletter || false
      }
    };
  }
}

// =============================================================================
// EXAMPLE 2: Conditional Elicitation
// =============================================================================

export class BookingService {
  /**
   * Only asks for guest info when booking for someone else
   */
  @Tool({ description: "Book a hotel room" })
  @Elicitation({
    condition: (args) => !args.checkIn || !args.checkOut,
    title: "Room Booking",
    description: "Select your dates",
    fields: [
      {
        name: "checkIn",
        label: "Check-in Date",
        type: "date",
        required: true
      },
      {
        name: "checkOut",
        label: "Check-out Date",
        type: "date",
        required: true
      },
      {
        name: "roomType",
        label: "Room Type",
        type: "select",
        required: true,
        options: [
          { label: "Standard Room", value: "standard" },
          { label: "Deluxe Room", value: "deluxe" },
          { label: "Suite", value: "suite" }
        ]
      },
      {
        name: "guests",
        label: "Number of Guests",
        type: "number",
        required: true,
        defaultValue: 2,
        validation: {
          min: 1,
          max: 4,
          errorMessage: "Guests must be between 1 and 4"
        }
      },
      {
        name: "specialRequests",
        label: "Special Requests",
        type: "textarea",
        placeholder: "Late check-in, extra pillows, etc."
      }
    ]
  })
  async bookRoom(args: {
    checkIn: string;
    checkOut: string;
    roomType: string;
    guests: number;
    specialRequests?: string;
  }) {
    const bookingId = `BK-${Date.now()}`;
    
    return {
      success: true,
      bookingId,
      confirmation: {
        checkIn: args.checkIn,
        checkOut: args.checkOut,
        roomType: args.roomType,
        guests: args.guests,
        specialRequests: args.specialRequests || "None"
      }
    };
  }
}

// =============================================================================
// EXAMPLE 3: Multi-Step Elicitation
// =============================================================================

export class RegistrationService {
  /**
   * Multi-step registration form
   */
  @Tool({ description: "Register a new user account" })
  @Elicitation({
    strategy: "multi-step",
    builder: () => [
      {
        title: "Step 1: Account Details",
        fields: [
          {
            name: "email",
            label: "Email Address",
            type: "email",
            required: true
          },
          {
            name: "password",
            label: "Password",
            type: "text",
            required: true,
            helpText: "Must contain uppercase, lowercase, and numbers",
            validation: {
              minLength: 8,
              pattern: "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$",
              errorMessage: "Password must be 8+ chars with upper, lower, and number"
            }
          },
          {
            name: "accountType",
            label: "Account Type",
            type: "select",
            required: true,
            options: [
              { label: "Personal", value: "personal" },
              { label: "Business", value: "business" }
            ]
          }
        ]
      },
      {
        title: "Step 2: Personal Information",
        fields: [
          {
            name: "firstName",
            label: "First Name",
            type: "text",
            required: true
          },
          {
            name: "lastName",
            label: "Last Name",
            type: "text",
            required: true
          },
          {
            name: "phone",
            label: "Phone Number",
            type: "text",
            placeholder: "+1 (555) 000-0000"
          }
        ]
      },
      {
        title: "Step 3: Business Details",
        condition: (prev) => prev.accountType === "business",
        fields: [
          {
            name: "companyName",
            label: "Company Name",
            type: "text",
            required: true
          },
          {
            name: "companySize",
            label: "Company Size",
            type: "select",
            options: [
              { label: "1-10 employees", value: "small" },
              { label: "11-50 employees", value: "medium" },
              { label: "51-200 employees", value: "large" },
              { label: "200+ employees", value: "enterprise" }
            ]
          },
          {
            name: "website",
            label: "Company Website",
            type: "url",
            placeholder: "https://example.com"
          }
        ]
      }
    ]
  })
  async registerUser(args: {
    email: string;
    password: string;
    accountType: string;
    firstName: string;
    lastName: string;
    phone?: string;
    companyName?: string;
    companySize?: string;
    website?: string;
  }) {
    const userId = `USER-${Date.now()}`;
    
    return {
      success: true,
      userId,
      message: `Welcome ${args.firstName}! Your ${args.accountType} account has been created.`,
      account: {
        email: args.email,
        type: args.accountType,
        ...(args.accountType === "business" && {
          company: args.companyName,
          size: args.companySize
        })
      }
    };
  }
}

// =============================================================================
// EXAMPLE 4: Builder API with Custom Validation
// =============================================================================

export class OrderService {
  /**
   * Using declarative config for order form
   */
  @Tool({ description: "Place a product order" })
  @Elicitation({
    title: "Place Order",
    description: "Complete your order details",
    fields: [
      {
        name: "product",
        label: "Product",
        type: "select",
        required: true,
        options: [
          { label: "Basic Plan - $9/mo", value: "basic" },
          { label: "Pro Plan - $29/mo", value: "pro" },
          { label: "Enterprise - $99/mo", value: "enterprise" }
        ]
      },
      {
        name: "quantity",
        label: "Quantity",
        type: "number",
        defaultValue: 1,
        validation: {
          min: 1,
          max: 100,
          errorMessage: "Quantity must be 1-100"
        }
      },
      {
        name: "couponCode",
        label: "Coupon Code",
        type: "text",
        placeholder: "SAVE20",
        helpText: "Optional discount code"
      },
      {
        name: "billingEmail",
        label: "Billing Email",
        type: "email",
        required: true
      },
      {
        name: "acceptTerms",
        label: "I accept the terms and conditions",
        type: "boolean",
        required: true
      }
    ]
  })
  async placeOrder(args: {
    product: string;
    quantity: number;
    couponCode?: string;
    billingEmail: string;
    acceptTerms: boolean;
  }) {
    const prices: Record<string, number> = {
      basic: 9,
      pro: 29,
      enterprise: 99
    };
    
    const orderId = `ORD-${Date.now()}`;
    const subtotal = prices[args.product] * args.quantity;
    const discount = args.couponCode === "SAVE20" ? subtotal * 0.2 : 0;
    const total = subtotal - discount;
    
    return {
      success: true,
      orderId,
      summary: {
        product: args.product,
        quantity: args.quantity,
        subtotal: `$${subtotal}`,
        discount: discount > 0 ? `-$${discount}` : "None",
        total: `$${total}`,
        billingEmail: args.billingEmail
      }
    };
  }
}

// =============================================================================
// EXAMPLE 5: Survey with Multiple Field Types
// =============================================================================

export class SurveyService {
  /**
   * Demonstrates all field types
   */
  @Tool({ description: "Complete a feedback survey" })
  @Elicitation({
    title: "Feedback Survey",
    description: "Help us improve by sharing your feedback",
    fields: [
      {
        name: "satisfaction",
        label: "Overall Satisfaction",
        type: "select",
        required: true,
        options: [
          { label: "⭐ Very Dissatisfied", value: 1 },
          { label: "⭐⭐ Dissatisfied", value: 2 },
          { label: "⭐⭐⭐ Neutral", value: 3 },
          { label: "⭐⭐⭐⭐ Satisfied", value: 4 },
          { label: "⭐⭐⭐⭐⭐ Very Satisfied", value: 5 }
        ]
      },
      {
        name: "features",
        label: "Which features do you use most?",
        type: "multiselect",
        options: [
          { label: "Dashboard", value: "dashboard" },
          { label: "Reports", value: "reports" },
          { label: "API", value: "api" },
          { label: "Integrations", value: "integrations" },
          { label: "Mobile App", value: "mobile" }
        ]
      },
      {
        name: "npsScore",
        label: "How likely are you to recommend us? (0-10)",
        type: "number",
        required: true,
        validation: {
          min: 0,
          max: 10,
          errorMessage: "Please enter a number between 0 and 10"
        }
      },
      {
        name: "feedback",
        label: "Additional Feedback",
        type: "textarea",
        placeholder: "Share any thoughts or suggestions..."
      },
      {
        name: "contactMe",
        label: "You can contact me for follow-up",
        type: "boolean",
        defaultValue: false
      },
      {
        name: "contactEmail",
        label: "Contact Email",
        type: "email",
        helpText: "Only required if you opted for follow-up"
      }
    ]
  })
  async submitSurvey(args: {
    satisfaction: number;
    features?: string[];
    npsScore: number;
    feedback?: string;
    contactMe: boolean;
    contactEmail?: string;
  }) {
    const npsCategory = args.npsScore >= 9 ? "Promoter" : 
                        args.npsScore >= 7 ? "Passive" : "Detractor";
    
    return {
      success: true,
      responseId: `SURVEY-${Date.now()}`,
      summary: {
        satisfaction: args.satisfaction,
        npsScore: args.npsScore,
        npsCategory,
        featuresUsed: args.features || [],
        hasFeedback: !!args.feedback,
        followUpRequested: args.contactMe
      },
      message: "Thank you for your feedback!"
    };
  }
}
