export function generateVCard(siteConfig = {}, cardCfg = {}) {
  const founderName = siteConfig.founderName || 'Clint McPherson';
  const businessName = siteConfig.businessName || 'Clint Portfolio';
  const founderTitle = siteConfig.founderTitle || 'Master Healthy Hair Specialist & Texture Artist';
  const phoneRaw = siteConfig.phoneRaw || '+12025671190';
  const email = siteConfig.email || 'clintportfolio@yahoo.com';
  const websiteUrl = cardCfg.websiteUrl || 'https://ctosy.com';
  const note = cardCfg.vcardNote || "One Treatment & Black Women's Hair Will Never Be The Same Again. Formaldehyde-Free Keratin Transformation Specialist.";
  const instagram = siteConfig.instagram || 'https://instagram.com/ctosy_3h';
  const tiktok = siteConfig.tiktok || 'https://www.tiktok.com/@ctosy3h';

  const parts = founderName.trim().split(/\s+/);
  const firstName = parts[0] || 'Clint';
  const lastName = parts.slice(1).join(' ') || 'McPherson';

  const vcard = `BEGIN:VCARD
VERSION:3.0
N:${lastName};${firstName};;;
FN:${founderName} - ${businessName}
ORG:${businessName}
TITLE:${founderTitle}
TEL;TYPE=CELL,VOICE,pref:${phoneRaw}
EMAIL;TYPE=WORK,INTERNET:${email}
EMAIL;TYPE=HOME,INTERNET:${email}
URL:${websiteUrl}
NOTE:${note}
ADR;TYPE=WORK:;;Washington;DC;;;USA
X-SOCIALPROFILE;type=instagram:${instagram}
X-SOCIALPROFILE;type=tiktok:${tiktok}
END:VCARD`;

  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${founderName.replace(/\s+/g, '_')}_${businessName.replace(/\s+/g, '_')}.vcf`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function shareDigitalCard(siteConfig = {}, cardCfg = {}) {
  const businessName = siteConfig.businessName || 'Clint Portfolio';
  const founderName = siteConfig.founderName || 'Clint McPherson';
  const founderTitle = siteConfig.founderTitle || 'Master Healthy Hair Specialist';
  const phone = siteConfig.phone || '(202) 567-1190';
  const shareData = {
    title: `${businessName} | Digital Business Card`,
    text: `${founderName} — ${founderTitle}. Call/Text: ${phone}`,
    url: typeof window !== 'undefined' ? (window.location.origin || window.location.href.split('#')[0].split('?')[0]) : (cardCfg.websiteUrl || 'https://ctosy.com')
  };

  if (navigator.share) {
    navigator.share(shareData).catch(() => {});
  } else {
    navigator.clipboard.writeText(shareData.url);
    alert('Digital Card link copied to clipboard!');
  }
}
