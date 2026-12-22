// الصق هنا القيم من: Firebase Console > Project settings > Your apps > Web app
// هذه القيم ليست سرية. الحماية تأتي من firestore.rules ومن كلمات المرور.
window.TDS_CONFIG = {
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    appId: ""
  },
  // حساب واحد لكل فئة. يجب أن تطابق الحسابات المنشأة في Firebase والعناوين في firestore.rules
  accounts: {
    mgr: "manager@transport.example",
    disp: "dispatcher@transport.example",
    sup: "supervisor@transport.example",
    wh: "warehouse@transport.example"
  }
};
