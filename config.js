// الصق هنا القيم من: Firebase Console > Project settings > Your apps > Web app
// هذه القيم ليست سرية. الحماية تأتي من firestore.rules ومن كلمات المرور.
window.TDS_CONFIG = {
  firebase: {
    apiKey: "AIzaSyDqKO6FvZ-yU4PzrmOium2NjpaFWDZh_QU",
    authDomain: "kfupm-logistics.firebaseapp.com",
    projectId: "kfupm-logistics",
    appId: "1:927413700165:web:4d56347c4bded5eef5052c"
  },
  // حساب واحد لكل فئة. يجب أن تطابق الحسابات المنشأة في Firebase والعناوين في firestore.rules
  accounts: {
    mgr: "manager@transport.example",
    disp: "dispatcher@transport.example",
    sup: "supervisor@transport.example",
    wh: "warehouse@transport.example"
  }
};
