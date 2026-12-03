/**
 * ============================================================================
 * LIC Agent Website Configuration (एजेंट विवरण सेटिंग्स)
 * ============================================================================
 * श्री राम प्रसाद यादव (LIC Advisor) - धनघटा, संत कबीर नगर (उत्तर प्रदेश)
 */

const AGENT_CONFIG = {
  // आपका नाम (Your Full Name)
  name: "श्री राम प्रसाद यादव",
  
  // पदवी / उपाधि (Designation)
  designation: "अधिकृत जीवन बीमा सलाहकार (LIC Advisor)",
  
  // उपाधियां व पहचान (Achievements / Recognition)
  membership: "अधिकृत LIC सलाहकार | 7+ वर्षों का अनुभव",
  
  // शाखा विवरण (Branch Details)
  agencyCode: "धनघटा शाखा (LIC)",
  branchName: "शाखा: धनघटा, संत कबीर नगर",
  branchCode: "धनघटा, यूपी",
  
  // संपर्क मोबाइल नंबर (Contact Mobile Number)
  phone: "+91 77529 65677",
  rawPhone: "7752965677", // बिना स्पेस या +91 के (कॉल हेतु)
  
  // व्हाट्सएप नंबर (WhatsApp Number)
  whatsapp: "+91 77529 65677",
  rawWhatsapp: "917752965677", // अंतर्राष्ट्रीय कोड के साथ
  
  // ईमेल पता (Email Address)
  email: "vishal18072007@gmail.com",
  
  // कार्यालय का पूरा पता (Full Office Address)
  officeAddress: "ग्राम - सेवाईपार, पोस्ट - शनिचरा बाजार, थाना - धनघटा, जिला - संत कबीर नगर, उत्तर प्रदेश - 272162",
  
  // कार्य समय (Working Hours)
  workingHours: "सोमवार - शनिवार: 9:30 AM - 7:30 PM (रविवार: पूर्व परामर्श पर)",
  
  // अनुभव (Years of Experience)
  experienceYears: "7+",
  
  // संतुष्ट ग्राहक (Satisfied Families)
  happyFamilies: "5,000+",
  
  // क्लेम सहायता (Claim Support)
  claimsSettled: "100% सहायता",
  
  // क्लेम निपटान दर (LIC Claim Settlement Ratio)
  settlementRatio: "99.2%"
};

// Auto-fill placeholders on page load
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-agent-field]").forEach(el => {
    const field = el.getAttribute("data-agent-field");
    if (AGENT_CONFIG[field]) {
      if (el.tagName === "A" && field === "phone") {
        el.setAttribute("href", `tel:${AGENT_CONFIG.rawPhone}`);
        el.textContent = AGENT_CONFIG.phone;
      } else if (el.tagName === "A" && field === "whatsapp") {
        el.setAttribute("href", `https://wa.me/${AGENT_CONFIG.rawWhatsapp}?text=${encodeURIComponent("नमस्ते, मुझे एलआईसी पॉलिसी के संबंध में निःशुल्क परामर्श चाहिए।")}`);
        el.textContent = AGENT_CONFIG.whatsapp;
      } else if (el.tagName === "A" && field === "email") {
        el.setAttribute("href", `mailto:${AGENT_CONFIG.email}`);
        el.textContent = AGENT_CONFIG.email;
      } else {
        el.textContent = AGENT_CONFIG[field];
      }
    }
  });

  // Set direct href for WhatsApp elements
  document.querySelectorAll(".direct-whatsapp-link").forEach(link => {
    link.setAttribute("href", `https://wa.me/${AGENT_CONFIG.rawWhatsapp}?text=${encodeURIComponent("नमस्ते, मुझे नई एलआईसी पॉलिसी के बारे में जानना है। कृपया मुझे जानकारी भेजें।")}`);
  });

  // Set direct href for Call elements
  document.querySelectorAll(".direct-call-link").forEach(link => {
    link.setAttribute("href", `tel:${AGENT_CONFIG.rawPhone}`);
  });
});
