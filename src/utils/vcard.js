export function generateVCard() {
  const vcard = `BEGIN:VCARD
VERSION:3.0
N:McPherson;Clint;;;
FN:Clint McPherson - Clint Portfolio
ORG:Clint Portfolio
TITLE:Master Healthy Hair Specialist & Texture Artist
TEL;TYPE=CELL,VOICE,pref:+12025671190
EMAIL;TYPE=WORK,INTERNET:clintportfolio@gmail.com
EMAIL;TYPE=HOME,INTERNET:clintportfolio@yahoo.com
URL:https://ctosy.com
NOTE:One Treatment & Black Women's Hair Will Never Be The Same Again. Formaldehyde-Free Keratin Transformation Specialist.
ADR;TYPE=WORK:;;Washington;DC;;;USA
X-SOCIALPROFILE;type=instagram:https://instagram.com/ctosy_3h
X-SOCIALPROFILE;type=tiktok:https://www.tiktok.com/@ctosy3h
END:VCARD`;

  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'Clint_McPherson_Clint_Portfolio.vcf');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function shareDigitalCard() {
  const shareData = {
    title: "Clint Portfolio | Digital Business Card",
    text: "Clint McPherson — Master Healthy Hair Specialist. One Treatment & Black Women's Hair Will Never Be The Same Again. Call/Text: (202) 567-1190",
    url: typeof window !== 'undefined' ? (window.location.origin || window.location.href.split('#')[0].split('?')[0]) : 'https://ctosy.com'
  };

  if (navigator.share) {
    navigator.share(shareData).catch(() => {});
  } else {
    navigator.clipboard.writeText(shareData.url);
    alert('Digital Card link copied to clipboard!');
  }
}

