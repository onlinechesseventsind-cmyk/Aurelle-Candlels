export interface InfoSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface InfoPage {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: InfoSection[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: 'How long does an Aurelle candle burn?',
    answer:
      'Burn time depends on the size you choose. Our Petite (120 g) candles burn for roughly 25–30 hours, Classic (220 g) for 45–50 hours and Grand (400 g) for 85–95 hours. Trimming the wick to 5 mm before each burn helps you get every last hour.',
  },
  {
    question: 'What kind of wax do you use?',
    answer:
      'Every Aurelle candle is hand-poured using 100% natural soy wax. It burns cleaner and slower than paraffin, holds fragrance beautifully and is biodegradable. We never blend in paraffin or palm wax.',
  },
  {
    question: 'Are your candles safe for pets and children?',
    answer:
      'We use phthalate-free fragrance oils and lead-free cotton wicks, and we avoid ingredients known to be harmful to cats and dogs. That said, no candle should ever be left burning unattended around children or pets — keep flames out of reach and always ventilate the room.',
  },
  {
    question: 'Do you offer Cash on Delivery?',
    answer:
      'Yes. Cash on Delivery is available on most Indian PIN codes and can be selected at checkout. Online payments through UPI, cards and net banking are enabled once Razorpay is configured for the store.',
  },
  {
    question: 'How much does shipping cost and how long will my order take?',
    answer:
      'Orders above ₹1,499 ship free across India. Below that, a flat shipping fee of ₹99 applies. In-stock orders are dispatched within 24–48 working hours and usually arrive within 3–7 working days, depending on your PIN code.',
  },
  {
    question: 'Can I add a gift note or hide the prices?',
    answer:
      'Absolutely. Add your message in the “Gift note” field at checkout and we will write it by hand on our letterpress card at no charge. Gift orders never include an invoice with prices.',
  },
  {
    question: 'What is your returns policy?',
    answer:
      'If your candle arrives damaged or you are not happy with your order, write to us within 7 days of delivery at hello@aurellecandles.in. Unused, unlit products in their original packaging can be returned for a replacement or refund. For hygiene reasons, candles that have been lit cannot be returned unless faulty.',
  },
  {
    question: 'Can I change or cancel my order?',
    answer:
      'Of course — as long as your order has not yet been handed to our courier partner. Email us at hello@aurellecandles.in with your order number as soon as possible and we will do our best to help.',
  },
];

export const infoPages: Record<string, InfoPage> = {
  'shipping-policy': {
    slug: 'shipping-policy',
    eyebrow: 'Customer Care',
    title: 'Shipping Policy',
    intro:
      'Every order is packed by hand with care. Here is everything you need to know about how and when your Aurelle candles will reach you.',
    updated: '1 December 2025',
    sections: [
      {
        heading: 'Dispatch timelines',
        paragraphs: [
          'In-stock orders are typically processed and handed to our delivery partners within 24–48 working hours (Monday to Saturday, excluding public holidays). Orders placed on Sundays or national holidays are processed on the next working day.',
          'During new collection launches and festive periods, dispatch may take up to 3 working days. If there is a delay with your order, we will keep you updated by email and SMS.',
        ],
      },
      {
        heading: 'Delivery estimates',
        bullets: [
          'Metro cities: 2–4 working days after dispatch',
          'Tier 2 & 3 cities: 3–6 working days after dispatch',
          'North-East, Jammu & Kashmir, Ladakh, Andaman & Nicobar: 5–9 working days after dispatch',
        ],
        paragraphs: [
          'Once your parcel is on its way, you will receive a tracking link by email or SMS. You can also check the latest status with our support team by quoting your order number.',
        ],
      },
      {
        heading: 'Shipping charges',
        paragraphs: [
          'Standard shipping is complimentary on all prepaid and Cash on Delivery orders above ₹1,499. For orders below ₹1,499, a flat fee of ₹99 applies. Any applicable Cash on Delivery handling fee is shown clearly at checkout before you pay.',
        ],
      },
      {
        heading: 'International orders',
        paragraphs: [
          'We currently ship only within India. For international enquiries or bulk gifting, please write to hello@aurellecandles.in and we will try to help where we can.',
        ],
      },
      {
        heading: 'Packaging',
        paragraphs: [
          'Candles are wrapped in tissue and cushioned with honeycomb paper inside a sturdy recycled carton. Glass vessels are double-protected to travel safely. Our packaging is plastic-free and widely recyclable.',
        ],
      },
    ],
  },
  'returns-refunds': {
    slug: 'returns-refunds',
    eyebrow: 'Customer Care',
    title: 'Returns & Refunds',
    intro:
      'We want you to love every Aurelle candle. If something is not right, we will make it right.',
    updated: '1 December 2025',
    sections: [
      {
        heading: 'Our promise',
        paragraphs: [
          'If your order arrives damaged, incorrect or faulty, please contact us within 48 hours of delivery with your order number and a photograph of the item and outer packaging. We will arrange a free replacement or a full refund — whichever you prefer.',
        ],
      },
      {
        heading: 'Change of mind',
        paragraphs: [
          'Unused, unlit candles in their original, unopened packaging can be returned within 7 days of delivery. To start a return, email hello@aurellecandles.in with your order number. Return shipping for change-of-mind returns is arranged at a flat fee of ₹99, which is deducted from your refund.',
          'For hygiene and safety reasons, candles that have been lit or used, and opened reed diffusers or mists, cannot be returned unless they are faulty.',
        ],
      },
      {
        heading: 'Non-returnable items',
        bullets: [
          'Candles that have been lit or burned',
          'Personalised or custom-made gifts',
          'Products marked “Final Sale” or “Limited Edition” where stated',
          'Items returned without their original packaging',
        ],
      },
      {
        heading: 'Refund timelines',
        paragraphs: [
          'Once your return reaches our studio and passes inspection, we will notify you by email. Approved refunds are processed to the original payment method within 5–7 working days. For Cash on Delivery orders, refunds are made by UPI or bank transfer to details you provide.',
        ],
      },
      {
        heading: 'Exchanges',
        paragraphs: [
          'The quickest way to exchange a product is to return the unused item for a refund and place a new order. If you would like help choosing a replacement, our team is happy to recommend a scent.',
        ],
      },
    ],
  },
  'privacy-policy': {
    slug: 'privacy-policy',
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    intro:
      'Your trust matters to us. This policy explains what information we collect, how we use it and the choices available to you.',
    updated: '1 December 2025',
    sections: [
      {
        heading: 'Information we collect',
        bullets: [
          'Contact and delivery details you provide at checkout: name, email address, phone number and shipping address',
          'Order history and preferences, such as saved wishlist items and sizes',
          'Messages you send us by email, contact form or social media',
          'Basic usage information such as pages visited and device type, where analytics are enabled',
        ],
      },
      {
        heading: 'How we use your information',
        paragraphs: [
          'We use your information to process and deliver orders, send order updates, respond to enquiries, improve our website and — only if you opt in — send our newsletter. We do not sell or rent your personal information to anyone.',
        ],
      },
      {
        heading: 'Preview mode notice',
        paragraphs: [
          'In this preview version of the store, shopping bag, wishlist, account details and orders are stored only in your own browser (localStorage). No account passwords or payment details are collected. When Supabase and Razorpay are connected, production data will be processed under their respective security and privacy terms.',
        ],
      },
      {
        heading: 'Cookies and local storage',
        paragraphs: [
          'We use browser local storage to remember your bag, wishlist and account state between visits. If analytics are added in future, we will update this policy and, where required, ask for consent.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'You may request access to, correction of or deletion of the personal information we hold about you, or withdraw marketing consent at any time, by emailing hello@aurellecandles.in. You can unsubscribe using the link in any newsletter email.',
        ],
      },
    ],
  },
  'terms-conditions': {
    slug: 'terms-conditions',
    eyebrow: 'Legal',
    title: 'Terms & Conditions',
    intro:
      'These terms govern your use of the Aurelle Candles website and the purchase of products from it. By placing an order you agree to them.',
    updated: '1 December 2025',
    sections: [
      {
        heading: 'About us',
        paragraphs: [
          'Aurelle Candles is a small-batch home fragrance studio based in India. References to “Aurelle”, “we”, “us” or “our” mean Aurelle Candles. References to “you” mean the visitor or customer using this website.',
        ],
      },
      {
        heading: 'Orders and pricing',
        paragraphs: [
          'All prices are listed in Indian Rupees (INR) and include applicable GST unless stated otherwise. We make every effort to display colours and fragrances accurately, but slight variation may occur between batches because products are made and finished by hand. We reserve the right to cancel an order in the rare event of a pricing error or stock unavailability, with a full refund.',
        ],
      },
      {
        heading: 'Payments',
        paragraphs: [
          'Cash on Delivery is available on eligible PIN codes. Online payments are processed by Razorpay once configured for the store. In this preview environment, online card and UPI payments are not active, and no payment details should be entered.',
        ],
      },
      {
        heading: 'Candle safety',
        paragraphs: [
          'Always place candles on a heat-resistant surface away from drafts, curtains, children and pets. Never leave a burning candle unattended. Trim the wick to 5 mm before each burn and discontinue use when 10 mm of wax remains. Failure to follow the burning instructions supplied with your candle may result in fire, injury or damage.',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          'All content on this website, including text, product names, photography, illustrations and the Aurelle name and logo, is owned by or licensed to Aurelle Candles and may not be reproduced without written permission.',
        ],
      },
      {
        heading: 'Governing law',
        paragraphs: [
          'These terms are governed by the laws of India. Any disputes are subject to the exclusive jurisdiction of the courts of Mumbai, Maharashtra.',
        ],
      },
    ],
  },
};
