import { Language } from '../types';

export interface TranslationDict {
  brandName: string;
  brandSub: string;
  navLedger: string;
  navOrders: string;
  navQuotation: string;
  navQuotationShort: string;
  priceRoundLabel: string;
  autoSavedLabel: string;
  userName: string;
  userEmail: string;

  // Orders page
  ordersPageTitle: string;
  ordersPageSubtitle: string;
  bannerTitle: string;
  bannerDesc: string;
  catAll: string;
  catFresh: string;
  catMarinated: string;
  perKg: string;
  btnAdd50: string;
  btnAdd10: string;
  cartTitle: string;
  cartEmptyTitle: string;
  cartEmptyDesc: string;
  cartResetSample: string;
  cartClear: string;
  tier100: string;
  tier100Active: string;
  tier200: string;
  tier200Active: string;
  cartSubtotal: string;
  discountLabel0: string;
  discountLabel5: string;
  discountLabel7: string;
  cartTotal: string;
  btnDownloadQuote: string;
  btnToQuote: string;
  btnRecordIncome: string;
  kgUnit: string;

  // Download modal
  modalTitle: string;
  modalCompany: string;
  modalTotalWeight: string;
  modalDiscountTier: string;
  modalNetTotal: string;
  modalCustomerLabel: string;
  modalCustomerPlaceholder: string;
  modalExportNote: string;
  modalBtnPrint: string;
  modalBtnDownloadHtml: string;
  modalBtnClose: string;
  priceSheetModalTitle: string;

  // Ledger page
  ledgerPageTitle: string;
  ledgerPageSubtitle: string;
  totalIncome: string;
  totalExpense: string;
  netProfit: string;
  addEntryBtn: string;
  exportCsvBtn: string;
  filterAll: string;
  filterIncome: string;
  filterExpense: string;
  searchPlaceholder: string;
  colDate: string;
  colType: string;
  colCategory: string;
  colDescription: string;
  colCounterparty: string;
  colAmount: string;
  colAction: string;
  incomeLabel: string;
  expenseLabel: string;
  noLedgerRows: string;

  // Quotation & Gmail page
  quotePageTitle: string;
  quotePageSubtitle: string;
  quoteDetailsHeading: string;
  quoteNumberLabel: string;
  customerNameLabel: string;
  customerEmailLabel: string;
  deliveryDateLabel: string;
  paymentTermsLabel: string;
  notesLabel: string;
  emailComposerHeading: string;
  emailSubjectLabel: string;
  emailBodyLabel: string;
  btnOpenGmail: string;
  btnCopyEmail: string;
  btnSaveQuoteLog: string;
  sentHistoryHeading: string;
  noSentQuotes: string;

  // Toasts
  toastAddedCart: string;
  toastRecordedIncome: string;
  toastCopied: string;
  toastQuoteSaved: string;
  toastEntryAdded: string;
  toastEntryDeleted: string;
}

export const I18N: Record<Language, TranslationDict> = {
  th: {
    brandName: 'ไก่นำโชค จำกัด',
    brandSub: 'Siam Feed & Food',
    navLedger: 'รายรับ-รายจ่าย',
    navOrders: 'สั่งซื้อเนื้อไก่',
    navQuotation: 'ใบเสนอราคา & Gmail',
    navQuotationShort: 'ใบเสนอราคา',
    priceRoundLabel: 'รอบราคา 1-15 ธ.ค. 69',
    autoSavedLabel: 'บันทึกในเครื่อง',
    userName: 'นรินทร์ ยุรยาตร์สัมพันธ์',
    userEmail: 'narin@gmail.com',

    ordersPageTitle: 'สั่งซื้อผลิตภัณฑ์เนื้อไก่',
    ordersPageSubtitle: 'ราคามาตรฐานรอบ 1-15 ธ.ค. 2569 (อ้างอิง Price.jpg)',
    bannerTitle: 'ชิ้นส่วนไก่สด โปรตีนสูง & ไก่หมักพร้อมย่าง',
    bannerDesc: 'ซื้อ 100 กก. ขึ้นไป ลด 5% • ซื้อ 200 กก. ขึ้นไป ลด 7%',
    catAll: 'ทั้งหมด',
    catFresh: 'ชิ้นส่วนไก่สด',
    catMarinated: 'ไก่ย่างเขาสวนกวาง',
    perKg: '/ กก.',
    btnAdd50: '+50 กก.',
    btnAdd10: '+10 กก.',
    cartTitle: 'สรุปรายการสั่งซื้อ',
    cartEmptyTitle: 'ยังไม่มีรายการสินค้าในคำสั่งซื้อ',
    cartEmptyDesc: 'กดปุ่ม +50 กก. ที่รายการสินค้าเพื่อคำนวณราคาวอลุ่ม',
    cartResetSample: 'โหลดรายการตัวอย่าง',
    cartClear: 'ล้างรายการ',
    tier100: '100+ กก. ลด 5%',
    tier100Active: '100+ กก. ลด 5% (ใช้งานอยู่)',
    tier200: '200+ กก. ลด 7%',
    tier200Active: '200+ กก. ลด 7% (ใช้งานอยู่)',
    cartSubtotal: 'ยอดรวมก่อนส่วนลด',
    discountLabel0: 'ส่วนลดปริมาณ (0% < 100 กก.)',
    discountLabel5: 'ส่วนลดปริมาณ (5% ≥ 100 กก.)',
    discountLabel7: 'ส่วนลดปริมาณ (7% ≥ 200 กก.)',
    cartTotal: 'ยอดรวมสุทธิ',
    btnDownloadQuote: 'ดาวน์โหลดใบเสนอราคา',
    btnToQuote: 'ส่งใบเสนอราคาทาง Gmail',
    btnRecordIncome: 'บันทึกรายรับเข้าบัญชี',
    kgUnit: 'กก.',

    modalTitle: 'ใบเสนอราคาพร้อมดาวน์โหลด',
    modalCompany: 'บริษัท สยามฟีดแอนด์ฟู้ด จำกัด (ไก่นำโชค)',
    modalTotalWeight: 'น้ำหนักรวมทั้งหมด',
    modalDiscountTier: 'ส่วนลดตามช่วงราคา',
    modalNetTotal: 'ยอดสุทธิในใบเสนอราคา',
    modalCustomerLabel: 'ชื่อลูกค้า / ร้านค้า',
    modalCustomerPlaceholder: 'เช่น ร้านส้มตำเขาสวนกวาง หรือ ตลาดไท',
    modalExportNote:
      'คุณสามารถพิมพ์ใบเสนอราคาเป็น PDF หรือดาวน์โหลดไฟล์ใบเสนอราคา HTML เพื่อส่งให้ลูกค้าได้ทันที',
    modalBtnPrint: 'พิมพ์ / บันทึกเป็น PDF',
    modalBtnDownloadHtml: 'ดาวน์โหลดไฟล์ใบเสนอราคา',
    modalBtnClose: 'ปิดหน้าต่าง',
    priceSheetModalTitle: 'ตารางราคามาตรฐาน (1-15 ธ.ค. 2569)',

    ledgerPageTitle: 'บัญชีรายรับ-รายจ่าย',
    ledgerPageSubtitle: 'บันทึกรายรับจากการขายไก่และค่าใช้จ่ายโรงงานไก่นำโชค',
    totalIncome: 'รายรับรวม',
    totalExpense: 'รายจ่ายรวม',
    netProfit: 'กำไรสุทธิ',
    addEntryBtn: 'บันทึกรายการใหม่',
    exportCsvBtn: 'ส่งออก CSV',
    filterAll: 'ทั้งหมด',
    filterIncome: 'รายรับ',
    filterExpense: 'รายจ่าย',
    searchPlaceholder: 'ค้นหารายการ, คู่ค้า, หมวดหมู่...',
    colDate: 'วันที่',
    colType: 'ประเภท',
    colCategory: 'หมวดหมู่',
    colDescription: 'รายละเอียด',
    colCounterparty: 'ลูกค้า / คู่ค้า',
    colAmount: 'จำนวนเงิน',
    colAction: 'จัดการ',
    incomeLabel: 'รายรับ',
    expenseLabel: 'รายจ่าย',
    noLedgerRows: 'ไม่พบรายการที่ตรงกับเงื่อนไขการค้นหา',

    quotePageTitle: 'ใบเสนอราคา & ส่งทาง Gmail',
    quotePageSubtitle: 'จัดทำใบเสนอราคาจากตะกร้าสินค้าและเปิดร่างอีเมลผ่าน Gmail',
    quoteDetailsHeading: 'ข้อมูลลูกค้าและใบเสนอราคา',
    quoteNumberLabel: 'เลขที่ใบเสนอราคา',
    customerNameLabel: 'ชื่อลูกค้า / บริษัท',
    customerEmailLabel: 'อีเมลผู้รับ (Gmail)',
    deliveryDateLabel: 'วันที่จัดส่ง',
    paymentTermsLabel: 'เงื่อนไขการชำระเงิน',
    notesLabel: 'หมายเหตุเพิ่มเติม',
    emailComposerHeading: 'ข้อความสำหรับส่งทาง Gmail',
    emailSubjectLabel: 'หัวข้ออีเมล',
    emailBodyLabel: 'เนื้อหาใบเสนอราคา',
    btnOpenGmail: 'เปิดร่างอีเมลใน Gmail',
    btnCopyEmail: 'คัดลอกข้อความ',
    btnSaveQuoteLog: 'บันทึกประวัติใบเสนอราคา',
    sentHistoryHeading: 'ประวัติใบเสนอราคาที่จัดทำ',
    noSentQuotes: 'ยังไม่มีประวัติใบเสนอราคาที่บันทึกไว้',

    toastAddedCart: 'เพิ่มสินค้าลงคำสั่งซื้อแล้ว',
    toastRecordedIncome: 'บันทึกรายรับเข้าบัญชีเรียบร้อยแล้ว',
    toastCopied: 'คัดลอกข้อความใบเสนอราคาแล้ว',
    toastQuoteSaved: 'บันทึกประวัติใบเสนอราคาเรียบร้อยแล้ว',
    toastEntryAdded: 'บันทึกรายการบัญชีเรียบร้อยแล้ว',
    toastEntryDeleted: 'ลบรายการบัญชีแล้ว',
  },
  en: {
    brandName: 'Kai Nam Chok Co.',
    brandSub: 'Siam Feed & Food',
    navLedger: 'Income & Expense',
    navOrders: 'Chicken Orders',
    navQuotation: 'Quotation & Gmail',
    navQuotationShort: 'Quotation',
    priceRoundLabel: 'Round Dec 1–15, 2026',
    autoSavedLabel: 'Saved locally',
    userName: 'Narin Yurayatsamphan',
    userEmail: 'narin@gmail.com',

    ordersPageTitle: 'Order Poultry Products',
    ordersPageSubtitle: 'Standard Wholesale Prices Dec 1–15, 2026 (Ref: Price.jpg)',
    bannerTitle: 'High-Protein Fresh Cuts & Marinated Chicken',
    bannerDesc: '100+ KG: 5% Off • 200+ KG: 7% Off',
    catAll: 'All',
    catFresh: 'Fresh Chicken Cuts',
    catMarinated: 'Khao Suan Kwang Grilled',
    perKg: '/ KG',
    btnAdd50: '+50 KG',
    btnAdd10: '+10 KG',
    cartTitle: 'Order Summary',
    cartEmptyTitle: 'Your wholesale order is empty',
    cartEmptyDesc: 'Click +50 KG on any product card to calculate volume discounts.',
    cartResetSample: 'Load Sample Order',
    cartClear: 'Clear Cart',
    tier100: '100+ KG: 5% Off',
    tier100Active: '100+ KG: 5% Off (Active)',
    tier200: '200+ KG: 7% Off',
    tier200Active: '200+ KG: 7% Off (Active)',
    cartSubtotal: 'Subtotal',
    discountLabel0: 'Volume Discount (0% < 100 KG)',
    discountLabel5: 'Volume Discount (5% ≥ 100 KG)',
    discountLabel7: 'Volume Discount (7% ≥ 200 KG)',
    cartTotal: 'Net Total',
    btnDownloadQuote: 'Download Quotation',
    btnToQuote: 'Send via Gmail',
    btnRecordIncome: 'Record as Income',
    kgUnit: 'KG',

    modalTitle: 'Quotation Ready to Download',
    modalCompany: 'Siam Feed & Food Co., Ltd. (Kai Nam Chok)',
    modalTotalWeight: 'Total Order Weight',
    modalDiscountTier: 'Volume Tier Discount',
    modalNetTotal: 'Quotation Net Total',
    modalCustomerLabel: 'Customer / Business Name',
    modalCustomerPlaceholder: 'e.g., Somtum Rim Khong or Talad Thai Wholesale',
    modalExportNote:
      'Print or save this quotation as a PDF, or download the formatted HTML quotation sheet to share with your customer.',
    modalBtnPrint: 'Print / Save PDF',
    modalBtnDownloadHtml: 'Download Quotation File',
    modalBtnClose: 'Close',
    priceSheetModalTitle: 'Standard Wholesale Price Sheet (Dec 1–15, 2026)',

    ledgerPageTitle: 'Income & Expense Ledger',
    ledgerPageSubtitle: 'Track poultry wholesale revenue and cold-chain operating expenses',
    totalIncome: 'Total Income',
    totalExpense: 'Total Expense',
    netProfit: 'Net Profit',
    addEntryBtn: 'New Entry',
    exportCsvBtn: 'Export CSV',
    filterAll: 'All',
    filterIncome: 'Income',
    filterExpense: 'Expense',
    searchPlaceholder: 'Search description, customer, category...',
    colDate: 'Date',
    colType: 'Type',
    colCategory: 'Category',
    colDescription: 'Description',
    colCounterparty: 'Customer / Vendor',
    colAmount: 'Amount',
    colAction: 'Action',
    incomeLabel: 'Income',
    expenseLabel: 'Expense',
    noLedgerRows: 'No ledger transactions match your current filter.',

    quotePageTitle: 'Quotation & Gmail Sender',
    quotePageSubtitle: 'Prepare itemized wholesale quotations from your active order and compose in Gmail',
    quoteDetailsHeading: 'Customer & Quotation Details',
    quoteNumberLabel: 'Quotation No.',
    customerNameLabel: 'Customer / Company Name',
    customerEmailLabel: 'Recipient Email (Gmail)',
    deliveryDateLabel: 'Delivery Date',
    paymentTermsLabel: 'Payment Terms',
    notesLabel: 'Additional Notes',
    emailComposerHeading: 'Gmail Message Composer',
    emailSubjectLabel: 'Email Subject',
    emailBodyLabel: 'Quotation Email Body',
    btnOpenGmail: 'Compose in Gmail',
    btnCopyEmail: 'Copy Message',
    btnSaveQuoteLog: 'Save to History',
    sentHistoryHeading: 'Saved Quotation History',
    noSentQuotes: 'No saved quotations yet.',

    toastAddedCart: 'Added to order summary',
    toastRecordedIncome: 'Order recorded in Income & Expense ledger',
    toastCopied: 'Quotation message copied to clipboard',
    toastQuoteSaved: 'Quotation saved to history',
    toastEntryAdded: 'Ledger entry added',
    toastEntryDeleted: 'Ledger entry deleted',
  },
  mm: {
    brandName: 'ไก่นำโชค ကုမ္ပဏီ',
    brandSub: 'Siam Feed & Food',
    navLedger: 'ဝင်ငွေ/ထွက်ငွေ',
    navOrders: 'ကြက်သားမှာယူရန်',
    navQuotation: 'ဈေးနှုန်းလွှာ & Gmail',
    navQuotationShort: 'ဈေးနှုန်းလွှာ',
    priceRoundLabel: 'ဒီဇင်ဘာ ၁-၁၅၊ ၂၀၂၆',
    autoSavedLabel: 'သိမ်းဆည်းပြီး',
    userName: 'Narin Yurayatsamphan',
    userEmail: 'narin@gmail.com',

    ordersPageTitle: 'ကြက်သားထုတ်ကုန် မှာယူရန်',
    ordersPageSubtitle: 'လက်ကားဈေးနှုန်း ဒီဇင်ဘာ ၁-၁၅၊ ၂၀၂၆ (Price.jpg)',
    bannerTitle: 'လတ်ဆတ်သော ကြက်သားအစိတ်အပိုင်းများ နှင့် ကြက်ကင်',
    bannerDesc: '100+ KG: 5% လျှော့ဈေး • 200+ KG: 7% လျှော့ဈေး',
    catAll: 'အားလုံး',
    catFresh: 'လတ်ဆတ်ကြက်သား',
    catMarinated: 'ခေါင်ဆွန်ကွမ် ကြက်ကင်',
    perKg: '/ KG',
    btnAdd50: '+50 KG',
    btnAdd10: '+10 KG',
    cartTitle: 'အော်ဒါအကျဉ်းချုပ်',
    cartEmptyTitle: 'အော်ဒါစာရင်း မရှိသေးပါ',
    cartEmptyDesc: 'ပစ္စည်းထည့်ရန် +50 KG ခလုတ်ကို နှိပ်ပါ',
    cartResetSample: 'နမူနာအော်ဒါထည့်ရန်',
    cartClear: 'စာရင်းဖျက်ရန်',
    tier100: '100+ KG: 5% Off',
    tier100Active: '100+ KG: 5% Off (အသုံးပြုနေသည်)',
    tier200: '200+ KG: 7% Off',
    tier200Active: '200+ KG: 7% Off (အသုံးပြုနေသည်)',
    cartSubtotal: 'စုစုပေါင်း (လျှော့ဈေးမပါ)',
    discountLabel0: 'ပမာဏလျှော့ဈေး (0% < 100 KG)',
    discountLabel5: 'ပမာဏလျှော့ဈေး (5% ≥ 100 KG)',
    discountLabel7: 'ပမာဏလျှော့ဈေး (7% ≥ 200 KG)',
    cartTotal: 'စုစုပေါင်း',
    btnDownloadQuote: 'ဈေးနှုန်းလွှာဒေါင်းလုဒ်လုပ်ရန်',
    btnToQuote: 'Gmail ဖြင့်ပို့ရန်',
    btnRecordIncome: 'ဝင်ငွေစာရင်းသွင်းရန်',
    kgUnit: 'KG',

    modalTitle: 'ဈေးနှုန်းလွှာ ဒေါင်းလုဒ်လုပ်ရန်အသင့်',
    modalCompany: 'Siam Feed & Food Co., Ltd. (ไก่นำโชค)',
    modalTotalWeight: 'စုစုပေါင်းအလေးချိန်',
    modalDiscountTier: 'လျှော့ဈေးနှုန်း',
    modalNetTotal: 'စုစုပေါင်းကျသင့်ငွေ',
    modalCustomerLabel: 'ဝယ်ယူသူ / ဆိုင်အမည်',
    modalCustomerPlaceholder: 'ဥပမာ - စားသောက်ဆိုင် သို့မဟုတ် လက်ကားဆိုင်',
    modalExportNote:
      'PDF အဖြစ် ပုံနှိပ်သိမ်းဆည်းနိုင်သည် သို့မဟုတ် HTML ဈေးနှုန်းလွှာဖိုင်ကို ဒေါင်းလုဒ်လုပ်နိုင်ပါသည်။',
    modalBtnPrint: 'ပုံနှိပ် / PDF သိမ်းရန်',
    modalBtnDownloadHtml: 'ဈေးနှုန်းလွှာဖိုင်ဒေါင်းလုဒ်',
    modalBtnClose: 'ပိတ်ရန်',
    priceSheetModalTitle: 'စံလက်ကားဈေးနှုန်းဇယား (ဒီဇင်ဘာ ၁-၁၅၊ ၂၀၂၆)',

    ledgerPageTitle: 'ဝင်ငွေနှင့် ထွက်ငွေစာရင်း',
    ledgerPageSubtitle: 'ကြက်သားရောင်းရငွေနှင့် လုပ်ငန်းသုံးစရိတ်များကို မှတ်တမ်းတင်ပါ',
    totalIncome: 'စုစုပေါင်းဝင်ငွေ',
    totalExpense: 'စုစုပေါင်းထွက်ငွေ',
    netProfit: 'အသားတင်အမြတ်',
    addEntryBtn: 'စာရင်းအသစ်ထည့်ရန်',
    exportCsvBtn: 'CSV ထုတ်ယူရန်',
    filterAll: 'အားလုံး',
    filterIncome: 'ဝင်ငွေ',
    filterExpense: 'ထွက်ငွေ',
    searchPlaceholder: 'အကြောင်းအရာ၊ ဖောက်သည် ရှာဖွေရန်...',
    colDate: 'ရက်စွဲ',
    colType: 'အမျိုးအစား',
    colCategory: 'ကဏ္ဍ',
    colDescription: 'အသေးစိတ်',
    colCounterparty: 'ဖောက်သည် / ဆိုင်',
    colAmount: 'ပမာဏ',
    colAction: 'လုပ်ဆောင်ချက်',
    incomeLabel: 'ဝင်ငွေ',
    expenseLabel: 'ထွက်ငွေ',
    noLedgerRows: 'ကိုက်ညီသော စာရင်းမှတ်တမ်း မရှိပါ',

    quotePageTitle: 'ဈေးနှုန်းလွှာ & Gmail ပေးပို့ရန်',
    quotePageSubtitle: 'အော်ဒါစာရင်းမှ ဈေးနှုန်းလွှာပြင်ဆင်ပြီး Gmail ဖြင့်ပေးပို့ပါ',
    quoteDetailsHeading: 'ဝယ်ယူသူနှင့် ဈေးနှုန်းလွှာအချက်အလက်',
    quoteNumberLabel: 'ဈေးနှုန်းလွှာအမှတ်',
    customerNameLabel: 'ဝယ်ယူသူ / ကုမ္ပဏီအမည်',
    customerEmailLabel: 'လက်ခံမည့် Gmail',
    deliveryDateLabel: 'ပို့ဆောင်မည့်ရက်စွဲ',
    paymentTermsLabel: 'ငွေပေးချေမှုစနစ်',
    notesLabel: 'မှတ်ချက်',
    emailComposerHeading: 'Gmail ပေးပို့မည့်စာသား',
    emailSubjectLabel: 'အီးမေးလ်ခေါင်းစဉ်',
    emailBodyLabel: 'ဈေးနှုန်းလွှာစာကိုယ်',
    btnOpenGmail: 'Gmail တွင်ဖွင့်ရန်',
    btnCopyEmail: 'စာသားကူးယူရန်',
    btnSaveQuoteLog: 'မှတ်တမ်းသိမ်းဆည်းရန်',
    sentHistoryHeading: 'သိမ်းဆည်းထားသော ဈေးနှုန်းလွှာများ',
    noSentQuotes: 'သိမ်းဆည်းထားသော ဈေးနှုန်းလွှာ မရှိသေးပါ',

    toastAddedCart: 'အော်ဒါစာရင်းသို့ ထည့်ပြီးပါပြီ',
    toastRecordedIncome: 'ဝင်ငွေစာရင်းသို့ မှတ်တမ်းတင်ပြီးပါပြီ',
    toastCopied: 'စာသားကို ကူးယူပြီးပါပြီ',
    toastQuoteSaved: 'ဈေးနှုန်းလွှာကို မှတ်တမ်းသိမ်းပြီးပါပြီ',
    toastEntryAdded: 'စာရင်းအသစ်ထည့်ပြီးပါပြီ',
    toastEntryDeleted: 'စာရင်းဖျက်ပြီးပါပြီ',
  },
};
