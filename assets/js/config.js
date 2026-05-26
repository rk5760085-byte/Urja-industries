/**
 * Urja Industries - Website Configuration File
 * Easily update company details, contact information, social links, and subsidy parameters here.
 * Changes made here will instantly reflect across the entire website.
 */

const URJA_CONFIG = {
    // Basic Company Info
    companyName: "Urja Industries",
    tagline: "Save Electricity Bills with Solar Energy",
    
    // Contact Information
    phone: "+91 73522 91495",
    phoneRaw: "+917352291495", // Raw format for tel: link
    
    email: "jk2050rb@gmail.com",
    
    whatsapp: "+91 73522 91495",
    whatsappRaw: "917352291495", // Raw format for WhatsApp API (no +, spaces, or leading zeros)
    whatsappMessage: "Hello Urja Industries! I am interested in rooftop solar installation under PM Surya Ghar Yojana. Please guide me.",
    
    address: "Parwati Bhawan, West Ramkrishna Nagar, New Bypass Road, Jaganpura, Patna, Bihar - 800027",
    googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.1382476569305!2d77.22238431508269!3d28.62562498242024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd2d79d50b4d%3A0x6739af3cfa0fbcf8!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi%20110001!5e0!3m2!1sen!2sin!4v1653456789012!5m2!1sen!2sin",

    // Social Links
    socials: {
        facebook: "https://facebook.com/urjaindustries",
        twitter: "https://twitter.com/urjaindustries",
        instagram: "https://instagram.com/urjaindustries",
        linkedin: "https://linkedin.com/company/urjaindustries"
    },

    // PM Surya Ghar Muft Bijli Yojana Subsidy Details (as of 2026)
    // 1 kW - Rs. 30,000 subsidy
    // 2 kW - Rs. 60,000 subsidy
    // 3 kW or more - Rs. 78,000 subsidy
    subsidyRules: {
        1: 30000,
        2: 60000,
        3: 78000,
        maxSubsidy: 78000
    },

    // Average cost per kW before subsidy (estimated in Rs.)
    averageCostPerKw: 60000,

    // Average monthly electricity savings per kW (estimated in Rs.)
    savingsPerKwPerMonth: 1200
};

// Export if in module environment, else attach to window
if (typeof module !== 'undefined' && module.exports) {
    module.exports = URJA_CONFIG;
} else {
    window.URJA_CONFIG = URJA_CONFIG;
}
