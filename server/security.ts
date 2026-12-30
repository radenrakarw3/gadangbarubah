import rateLimit from 'express-rate-limit';
import { Request, Response, NextFunction } from 'express';

// Honeypot middleware - detects automated form submissions
export const honeypot = (req: Request, res: Response, next: NextFunction) => {
  // Check for honeypot fields in POST requests
  if (req.method === 'POST' && req.body) {
    // Common honeypot field names
    const honeypotFields = ['website', 'url', 'email_confirmation', 'phone_confirm', 'address_line_3'];
    
    for (const field of honeypotFields) {
      if (req.body[field] && req.body[field].trim() !== '') {
        console.log(`🍯 Honeypot triggered - Field: ${field}, Value: ${req.body[field]}, IP: ${req.ip}`);
        return res.status(403).json({
          success: false,
          message: "Invalid form submission",
          code: "HONEYPOT_DETECTED"
        });
      }
    }
  }
  
  next();
};

// Rate limit untuk endpoint admin (bukan member legacy)
export const adminApiSecurity = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 120,
  message: {
    success: false,
    message: "Terlalu banyak permintaan. Coba lagi dalam beberapa menit.",
    code: "API_RATE_LIMIT",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Legacy alias — prefer adminApiSecurity
export const memberEndpointSecurity = adminApiSecurity;
