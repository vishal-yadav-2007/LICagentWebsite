/**
 * ============================================================================
 * LIC Agent Website Configuration (एजेंट विवरण सेटिंग्स)
 * ============================================================================
 * प्रिय एजेंट महोदय, आप नीचे दिए गए विवरणों को अपनी जानकारी के अनुसार बदल सकते हैं।
 * ये सभी जानकारी आपकी पूरी वेबसाइट पर अपने आप प्रदर्शित होगी।
 */

const AGENT_CONFIG = {
  // आपका नाम (Your Full Name)
  name: "श्री राहुल वर्मा",
  
  // पदवी / उपाधि (Designation)
  designation: "वरिष्ठ मुख्य जीवन बीमा सलाहकार (Senior Life Insurance Advisor)",
  
  // उपाधियां व क्लब सदस्यता (Club Membership / Achievements)
  membership: "MDRT (USA) | क्लब मेंबर एडवाइजर | शतकवीर",
  
  // एजेंसी कोड व ब्रांच कोड (Agency Code & Branch Code)
  agencyCode: "03498XXXX",
  branchName: "शाखा 11A, कनाट प्लेस, नई दिल्ली",
  branchCode: "11A-DEL",
  
  // संपर्क मोबाइल नंबर (Contact Mobile Number)
  phone: "+91 98765 43210",
  rawPhone: "9876543210", // बिना स्पेस या +91 के (कॉल हेतु)
  
  // व्हाट्सएप नंबर (WhatsApp Number)
  whatsapp: "+91 98765 43210",
  rawWhatsapp: "919876543210", // अंतर्राष्ट्रीय कोड के साथ
  
  // ईमेल पता (Email Address)
  email: "contact@licadvisor-demo.in",
  
  // कार्यालय का पूरा पता (Full Office Address)
  officeAddress: "कार्यालय नंबर 402, चौथी मंजिल, एलआईसी डिवीजनल ऑफिस के पास, कनाट प्लेस, नई दिल्ली - 110001",
  
  // कार्य समय (Working Hours)
  workingHours: "सोमवार - शनिवार: 9:30 AM - 7:30 PM (रविवार: पूर्व परामर्श पर)",
  
  // अनुभव (Years of Experience)
  experienceYears: "12+",
  
  // संतुष्ट ग्राहक (Satisfied Families)
  happyFamilies: "2,500+",
  
  // कुल क्लेम सेटलमेंट राशि (Total Claim Settled)
  claimsSettled: "₹18+ करोड़",
  
  // क्लेम निपटान दर (Claim Settlement Ratio)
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
