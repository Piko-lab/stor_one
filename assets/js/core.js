/* ==========================================================================
   STOR ONE — core.js
   i18n · seed catalog · localStorage state · cart · orders · auth
   No build step, no dependencies: works from file://, a dev server or GitHub Pages.
   ========================================================================== */
(function () {
  'use strict';

  var SO = (window.SO = window.SO || {});
  var PREFIX = 'storone.v2.';

  /* ------------------------------------------------------------------ i18n */
  /* [ arabic, french ] */
  var DICT = {
    nav_home: ['الرئيسية', 'Accueil'],
    nav_shop: ['المتجر', 'Boutique'],
    nav_contact: ['تواصل معنا', 'Contact'],
    nav_login: ['دخول', 'Connect'],
    nav_dash: ['لوحتي', 'Mon espace'],
    cart: ['السلة', 'Panier'],

    hero_cta: ['تسوّق المجموعة', 'Voir la collection'],
    hero_wa: ['اطلب على واتساب', 'Commander sur WhatsApp'],
    hero_stat_1: ['قطعة في المجموعة', 'pièces en stock'],
    hero_stat_2: ['مدينة مغربية', 'villes livrées'],
    hero_stat_3: ['ساعة للتوصيل', 'h de livraison'],

    perks_1: ['توصيل 24–48 ساعة', 'Livraison 24–48h'],
    perks_1s: ['لجميع المدن المغربية', 'Partout au Maroc'],
    perks_2: ['الدفع عند الاستلام', 'Paiement à la livraison'],
    perks_2s: ['خلّص منين توصلك السلعة', 'Vous payez à réception'],
    perks_3: ['استبدال خلال 7 أيام', 'Échange sous 7 jours'],
    perks_3s: ['المقاس ما عجبكش؟ نبدلوه', 'Mauvaise taille ? On échange'],

    sec_featured: ['الأكثر مبيعاً', 'Les best-sellers'],
    sec_featured_sub: ['القطع اللي كيطلبوها الناس بزاف', 'Les pièces les plus demandées'],
    sec_new: ['وصل حديثاً', 'Nouveautés'],
    sec_new_sub: ['آخر ما زادنا في المتجر', 'Les dernières pièces ajoutées'],
    sec_cats: ['تسوّق حسب الفئة', 'Par catégorie'],
    view_all: ['عرض الكل', 'Tout voir'],

    cat_men: ['رجالي', 'Homme'],
    cat_women: ['نسائي', 'Femme'],
    cat_accessories: ['إكسسوارات', 'Accessoires'],
    cat_all: ['الكل', 'Tout'],

    shop_title: ['المتجر', 'La boutique'],
    shop_sub: ['كل القطع المتوفرة دابا', 'Toutes les pièces disponibles'],
    search_ph: ['قلّب على قطعة…', 'Rechercher une pièce…'],
    sort_new: ['الأحدث', 'Plus récents'],
    sort_price_asc: ['الثمن: من الأرخص', 'Prix croissant'],
    sort_price_desc: ['الثمن: من الأغلى', 'Prix décroissant'],
    results_n: ['{n} قطعة', '{n} pièce(s)'],
    no_results: ['ما لقيناش شي حاجة', 'Aucun résultat'],
    no_results_sub: ['جرّب كلمة أخرى ولا بدّل الفئة', 'Essayez un autre mot ou une autre catégorie'],
    clear: ['مسح', 'Effacer'],

    add_to_cart: ['زيد للسلة', 'Ajouter au panier'],
    buy_wa: ['اطلب دغيا على واتساب', 'Commander sur WhatsApp'],
    size: ['المقاس', 'Taille'],
    color: ['اللون', 'Couleur'],
    qty: ['الكمية', 'Quantité'],
    desc: ['الوصف', 'Description'],
    out_of_stock: ['ما كاينش فالمخزون', 'Rupture de stock'],
    last_pieces: ['باقي {n} قطع فقط', 'Plus que {n} pièces'],
    in_stock: ['متوفر', 'En stock'],
    back_shop: ['رجع للمتجر', 'Retour à la boutique'],
    pdp_ship: ['التوصيل', 'Livraison'],
    pdp_ship_v: ['24–48 ساعة لجميع المدن', '24–48h partout au Maroc'],
    pdp_pay: ['الدفع', 'Paiement'],
    pdp_pay_v: ['عند الاستلام، خلّص منين توصلك', 'À la livraison, à réception'],
    pdp_swap: ['الاستبدال', 'Échange'],
    pdp_swap_v: ['خلال 7 أيام إذا المقاس ما مناسبش', 'Sous 7 jours si la taille ne va pas'],
    choose_size: ['اختار المقاس', 'Choisissez une taille'],

    cart_title: ['السلة', 'Panier'],
    cart_empty: ['السلة خاوية', 'Votre panier est vide'],
    cart_empty_sub: ['زيد شي قطعة وعاود رجع هنا', 'Ajoutez une pièce pour commencer'],
    continue: ['كمّل التسوّق', 'Continuer mes achats'],
    subtotal: ['المجموع الفرعي', 'Sous-total'],
    shipping: ['التوصيل', 'Livraison'],
    free: ['مجاني', 'Offerte'],
    total: ['المجموع', 'Total'],
    free_hint: ['زيد {x} وتوصيلك يولي مجاني', 'Encore {x} pour la livraison offerte'],
    checkout: ['إتمام الطلب', 'Passer la commande'],
    remove: ['حيد', 'Retirer'],
    qty_short: ['الكمية', 'Qté'],

    checkout_title: ['معلومات التوصيل', 'Informations de livraison'],
    f_name: ['الاسم الكامل', 'Nom complet'],
    f_phone: ['رقم الهاتف', 'Téléphone'],
    f_city: ['المدينة', 'Ville'],
    f_address: ['العنوان', 'Adresse'],
    f_email: ['البريد الإلكتروني (اختياري)', 'E-mail (optionnel)'],
    f_note: ['ملاحظة (اختياري)', 'Note (optionnel)'],
    f_note_ph: ['مثلاً: عيّط ليا قبل التوصيل', 'Ex : appeler avant la livraison'],
    place_order: ['أكّد الطلب', 'Confirmer la commande'],
    err_required: ['عمر هاد الخانات', 'Merci de remplir ce champ'],
    err_phone: ['رقم الهاتف ماشي صحيح', 'Numéro de téléphone invalide'],
    order_ok: ['تسجّل الطلب!', 'Commande enregistrée !'],
    order_ok_sub: ['غادي نتواصلو معاك للتأكيد', 'Nous vous contactons pour confirmer'],
    order_ref: ['رقم الطلب', 'Référence'],
    send_wa: ['صيفط الطلب على واتساب', 'Envoyer sur WhatsApp'],
    close: ['سد', 'Fermer'],
    added: ['تزادت للسلة', 'Ajouté au panier'],
    need_size: ['اختار المقاس عافاك', 'Choisissez une taille'],

    ftr_shop: ['المتجر', 'Boutique'],
    ftr_help: ['مساعدة', 'Aide'],
    ftr_contact: ['التواصل', 'Contact'],
    ftr_follow: ['تبعنا', 'Nous suivre'],
    ftr_ship: ['التوصيل والأثمان', 'Livraison & tarifs'],
    ftr_swap: ['الاستبدال', 'Échanges'],
    ftr_size: ['دليل المقاسات', 'Guide des tailles'],
    ftr_rights: ['جميع الحقوق محفوظة', 'Tous droits réservés'],
    ftr_made: ['صُنع بحب في المغرب', 'Fait avec soin au Maroc'],

    login_title: ['دخول', 'Connexion'],
    login_sub: ['دخل لحسابك باش تشوف طلباتك ولا تدير المتجر', 'Connectez-vous pour gérer la boutique ou suivre vos commandes'],
    email: ['البريد الإلكتروني', 'E-mail'],
    password: ['كلمة السر', 'Mot de passe'],
    sign_in: ['دخول', 'Connect'],
    bad_creds: ['البريد ولا كلمة السر غالطة', 'E-mail ou mot de passe incorrect'],
    demo_title: ['حسابات تجريبية', 'Comptes de démo'],
    demo_admin: ['أدمين', 'Admin'],
    demo_client: ['كليان', 'Client'],
    fill: ['عمّر', 'Remplir'],
    create_acc: ['ما عندكش حساب؟ دير واحد', 'Pas de compte ? Créer un compte'],
    have_acc: ['عندك حساب؟ دخل', 'Déjà un compte ? Connect'],
    reg_title: ['حساب جديد', 'Créer un compte'],
    reg_sub: ['باش تتبع طلباتك بسهولة', 'Pour suivre vos commandes'],
    register: ['دير الحساب', 'Créer le compte'],
    err_exists: ['هاد البريد مستعمل', 'Cet e-mail est déjà utilisé'],
    err_pass: ['كلمة السر قصيرة (6 حروف على الأقل)', 'Mot de passe trop court (6 caractères min.)'],
    back_store: ['رجع للمتجر', 'Retour à la boutique'],
    logout: ['خروج', 'Déconnexion'],

    d_overview: ['نظرة عامة', 'Vue d’ensemble'],
    d_products: ['المنتجات', 'Produits'],
    d_orders: ['الطلبات', 'Commandes'],
    d_settings: ['الإعدادات', 'Paramètres'],
    d_profile: ['معلوماتي', 'Mon profil'],
    d_myorders: ['طلباتي', 'Mes commandes'],
    role_admin: ['أدمين', 'Administrateur'],
    role_client: ['كليان', 'Client'],
    role_owner: ['صاحب المتجر', 'Propriétaire'],
    d_users: ['الحسابات', 'Comptes'],
    new_user: ['حساب جديد', 'Nouveau compte'],
    edit_user: ['تعديل الحساب', 'Modifier le compte'],
    f_role: ['الدور', 'Rôle'],
    tbl_user: ['الحساب', 'Compte'],
    search_users: ['قلّب على حساب…', 'Rechercher un compte…'],
    no_users: ['ما كاين حتى حساب', 'Aucun compte'],
    no_users_sub: ['زيد حساب أدمين ولا كليان من هنا', 'Créez un compte admin ou client ici'],
    err_email: ['البريد الإلكتروني ماشي صحيح', 'E-mail invalide'],
    err_last_owner: ['خاص يبقى على الأقل حساب صاحب متجر واحد', 'Il doit rester au moins un propriétaire'],
    err_self: ['ما تقدرش تبدّل دور حسابك ولا تحيدو', 'Vous ne pouvez pas changer le rôle de votre propre compte'],
    pass_keep: ['خليه خاوي إلا ما بغيتيش تبدلو', 'Laisser vide pour ne pas changer'],
    acc_created: ['تحل الحساب', 'Compte créé'],
    acc_updated: ['تعدّل الحساب', 'Compte mis à jour'],
    acc_deleted: ['تحيد الحساب', 'Compte supprimé'],
    confirm_del_user: ['متأكد بغيت تحذف هاد الحساب؟', 'Supprimer ce compte ?'],
    you: ['أنت', 'vous'],
    owner_only: ['هاد الشي غير لصاحب المتجر', 'Réservé au propriétaire'],

    stat_sales: ['المبيعات', 'Ventes'],
    stat_orders: ['الطلبات', 'Commandes'],
    stat_products: ['المنتجات', 'Produits'],
    stat_pending: ['طلبات جديدة', 'Nouvelles commandes'],
    recent_orders: ['آخر الطلبات', 'Dernières commandes'],
    low_stock: ['مخزون ضعيف', 'Stock faible'],
    all_good: ['كلشي مزيان', 'Tout est bon'],
    view_store: ['شوف المتجر', 'Voir la boutique'],

    new_product: ['منتج جديد', 'Nouveau produit'],
    search_products: ['قلّب على منتج…', 'Rechercher un produit…'],
    tbl_product: ['المنتج', 'Produit'],
    tbl_category: ['الفئة', 'Catégorie'],
    tbl_price: ['الثمن', 'Prix'],
    tbl_stock: ['المخزون', 'Stock'],
    tbl_status: ['الحالة', 'Statut'],
    tbl_actions: ['إجراءات', 'Actions'],
    edit: ['تعديل', 'Modifier'],
    delete: ['حذف', 'Supprimer'],
    duplicate: ['نسخة', 'Dupliquer'],
    save: ['سجّل', 'Enregistrer'],
    cancel: ['إلغاء', 'Annuler'],
    add_product: ['زيد المنتج', 'Ajouter le produit'],
    edit_product: ['تعديل المنتج', 'Modifier le produit'],
    f_image: ['الصورة', 'Image'],
    f_upload: ['رفع صورة من الجهاز', 'Importer une image'],
    f_or_url: ['ولا حط لينك صورة', 'ou collez un lien'],
    f_name_ar: ['الاسم بالعربية', 'Nom (arabe)'],
    f_name_fr: ['الاسم بالفرنسية', 'Nom (français)'],
    f_desc_ar: ['الوصف بالعربية', 'Description (arabe)'],
    f_desc_fr: ['الوصف بالفرنسية', 'Description (français)'],
    f_price: ['الثمن', 'Prix'],
    f_old_price: ['الثمن القديم (اختياري)', 'Ancien prix (optionnel)'],
    f_stock: ['المخزون', 'Stock'],
    f_sizes: ['المقاسات', 'Tailles'],
    f_colors: ['الألوان', 'Couleurs'],
    f_featured: ['يبان في «الأكثر مبيعاً»', 'Mettre en avant'],
    f_active: ['منشور في المتجر', 'Visible en boutique'],
    on: ['ظاهر', 'En ligne'],
    off: ['مخفي', 'Masqué'],
    no_products: ['ما كاين حتى منتج', 'Aucun produit'],
    no_products_sub: ['زيد أول منتج باش يبان فالمتجر', 'Ajoutez un produit pour commencer'],
    confirm_del: ['متأكد بغيت تحذف؟', 'Confirmer la suppression ?'],
    saved: ['تسجّل', 'Enregistré'],
    deleted: ['تحذف', 'Supprimé'],
    err_name: ['عمر الاسم بالعربية ولا بالفرنسية', 'Renseignez un nom (arabe ou français)'],
    err_price: ['الثمن خاصو يكون أكبر من 0', 'Le prix doit être supérieur à 0'],

    new_order: ['جديد', 'Nouveau'],
    confirmed: ['مؤكد', 'Confirmée'],
    shipped: ['في الطريق', 'Expédiée'],
    delivered: ['توصل', 'Livrée'],
    cancelled: ['ملغى', 'Annulée'],
    tbl_ref: ['الطلب', 'Réf.'],
    tbl_date: ['التاريخ', 'Date'],
    tbl_client: ['العميل', 'Client'],
    tbl_items: ['القطع', 'Articles'],
    tbl_total: ['المجموع', 'Total'],
    order_details: ['تفاصيل الطلب', 'Détails de la commande'],
    customer: ['العميل', 'Client'],
    items: ['القطع', 'Articles'],
    note: ['ملاحظة', 'Note'],
    change_status: ['بدّل الحالة', 'Changer le statut'],
    no_orders: ['ما كاين حتى طلب دابا', 'Aucune commande pour le moment'],
    no_orders_sub: ['الطلبات اللي كتجيك من المتجر كتبان هنا', 'Les commandes de la boutique apparaissent ici'],
    items_n: ['{n} قطعة', '{n} article(s)'],

    settings_title: ['إعدادات المتجر', 'Paramètres de la boutique'],
    s_identity: ['هوية المتجر', 'Identité'],
    s_contact: ['التواصل', 'Contact'],
    s_shipping: ['التوصيل', 'Livraison'],
    s_home: ['الصفحة الرئيسية', 'Page d’accueil'],
    s_data: ['النسخ الاحتياطي والبيانات', 'Données & sauvegarde'],
    f_store_name: ['اسم المتجر', 'Nom de la boutique'],
    f_tagline: ['الوصف القصير', 'Slogan'],
    f_currency: ['رمز العملة', 'Symbole monétaire'],
    f_whatsapp: ['رقم واتساب (بلا + و بلا مسافات)', 'Numéro WhatsApp (sans + ni espaces)'],
    f_phone: ['رقم الهاتف', 'Téléphone'],
    f_instagram: ['إنستغرام', 'Instagram'],
    f_address: ['العنوان', 'Adresse'],
    f_announce: ['شريط الإعلان', 'Bandeau d’annonce'],
    f_shipping: ['ثمن التوصيل', 'Frais de livraison'],
    f_free_from: ['التوصيل مجاني بدءاً من', 'Livraison offerte dès'],
    f_hero_title: ['عنوان الواجهة', 'Titre du hero'],
    f_hero_text: ['نص الواجهة', 'Texte du hero'],
    f_hero_badge: ['شارة الواجهة', 'Badge du hero'],
    f_accent: ['اللون الأساسي', 'Couleur d’accent'],
    export_json: ['تحميل نسخة (JSON)', 'Télécharger une sauvegarde'],
    import_json: ['رفع نسخة', 'Importer une sauvegarde'],
    reset_demo: ['رجع البيانات الأصلية', 'Réinitialiser les données'],
    reset_confirm: ['غادي يتحيد كلشي وترجع البيانات الأصلية. متأكد؟', 'Tout sera effacé et remplacé par les données d’origine. Continuer ?'],
    data_note: ['البيانات محفوظة فهاد المتصفح فقط. حمّل نسخة باش ما تضيعش، ولا باش تنقل المتجر لحاسوب آخر.', 'Les données sont stockées dans ce navigateur uniquement. Téléchargez une sauvegarde pour les conserver ou les transférer.'],
    imported: ['تحمّلت النسخة', 'Sauvegarde importée'],
    import_err: ['الملف ماشي صحيح', 'Fichier invalide'],
    empty: ['فارغ', 'Vide'],

    c_hello: ['أهلاً', 'Bonjour'],
    c_orders_sub: ['تابع حالة الطلبات اللي درت', 'Suivez l’état de vos commandes'],
    c_profile_sub: ['المعلومات اللي كنستعملوها فالتوصيل', 'Les informations utilisées pour la livraison'],
    c_empty: ['ما عندك حتى طلب', 'Aucune commande'],
    c_empty_sub: ['تسوّق دابا وغادي تلقى طلباتك هنا', 'Commandez et retrouvez vos commandes ici'],
    c_saved: ['تسجّلت المعلومات', 'Informations enregistrées'],
    c_hello_sub: ['مرحبا بيك فالمتجر', 'Bienvenue dans la boutique'],
    c_need_help: ['محتاج مساعدة؟ كلمنا على واتساب', 'Besoin d’aide ? Écrivez-nous sur WhatsApp'],
    pieces: ['قطعة', 'pièces']
  };

  SO.lang = localStorage.getItem(PREFIX + 'lang') || 'ar';

  SO.t = function (key) {
    var entry = DICT[key];
    if (!entry) return key;
    return entry[SO.lang === 'ar' ? 0 : 1];
  };

  /* pick the right side of a bilingual field ({ar, fr} or a plain string) */
  SO.pick = function (field) {
    if (field == null) return '';
    if (typeof field === 'string') return field;
    return field[SO.lang] || field.ar || field.fr || '';
  };

  SO.catLabel = function (key) {
    return SO.t('cat_' + key);
  };

  /* ------------------------------------------------------------- storage */
  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(PREFIX + key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch (e) {
      SO.toast(SO.lang === 'ar' ? 'الذاكرة عامرة — صغّر الصور' : 'Stockage plein — réduisez les images', 'bad');
      return false;
    }
  }

  SO.read = read;
  SO.write = write;

  /* Some browsers block localStorage on file:// — the store still renders,
     but nothing is saved and the dashboard looks like it "doesn't work". */
  SO.storageOk = (function () {
    try {
      localStorage.setItem(PREFIX + '__probe', '1');
      localStorage.removeItem(PREFIX + '__probe');
      return true;
    } catch (e) {
      return false;
    }
  })();

  /* ----------------------------------------------------------- seed data */
  function seedSettings() {
    return {
      storeName: 'STOR ONE',
      tagline: { ar: 'ملابس عصرية، قطع محدودة، جودة مختارة', fr: 'Vêtements modernes, pièces limitées, qualité choisie' },
      sym: { ar: 'د.م.', fr: 'DH' },
      announcement: {
        ar: 'توصيل لجميع المدن المغربية · الدفع عند الاستلام · استبدال خلال 7 أيام',
        fr: 'Livraison partout au Maroc · Paiement à la livraison · Échange sous 7 jours'
      },
      heroBadge: { ar: 'مجموعة جديدة', fr: 'Nouvelle collection' },
      heroTitle: { ar: 'ستريت وير\nبلمسة مغربية', fr: 'LE STREETWEAR\nÀ LA MAROCAINE' },
      heroText: {
        ar: 'قطع محدودة، خامات مختارة بعناية، وتوصيل سريع حتى لباب دارك.',
        fr: 'Pièces limitées, matières sélectionnées avec soin, livraison rapide jusqu’à votre porte.'
      },
      heroImage: 'assets/img/hero.jpg',
      shipping: 30,
      freeFrom: 500,
      whatsapp: '212600000000',
      phone: '+212 6 00 00 00 00',
      instagram: 'stor.one',
      email: 'hello@storone.ma',
      address: { ar: 'الدار البيضاء، المغرب', fr: 'Casablanca, Maroc' },
      accent: '#ff4d1f'
    };
  }

  function seedProducts() {
    var base = Date.now();
    return [
      {
        id: 'p-hoodie',
        name: { ar: 'هودي أوفرسايز ONE', fr: 'Hoodie Oversize ONE' },
        desc: {
          ar: 'هودي قطن ثقيل 400غ، قَصّة أوفرسايز، جيب كانغورو وخيط مخفي. دافي وكيبقى مليح مع الغسيل.',
          fr: 'Hoodie en coton lourd 400 g, coupe oversize, poche kangourou et coutures renforcées. Chaud et durable.'
        },
        price: 349, oldPrice: 449, category: 'men', image: 'assets/img/hoodie.jpg',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['#111111', '#8a8f7a'], stock: 24, featured: true, active: true, createdAt: base - 8000
      },
      {
        id: 'p-tee',
        name: { ar: 'تي شيرت إسينشيال', fr: 'T-shirt Essential' },
        desc: {
          ar: 'تي شيرت قطن 100% بوزن 220غ، رقبة دائرية مقوّاة، قطعة أساسية كل نهار.',
          fr: 'T-shirt 100 % coton 220 g, col rond renforcé, la pièce essentielle du quotidien.'
        },
        price: 149, oldPrice: 0, category: 'men', image: 'assets/img/tee.jpg',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['#f5f2ea', '#111111'], stock: 40, featured: true, active: true, createdAt: base - 7000
      },
      {
        id: 'p-bomber',
        name: { ar: 'جاكيت بومبر', fr: 'Veste Bomber' },
        desc: {
          ar: 'بومبر نايلون خفيف مقاوم للريح، بطانة ناعمة وجيوب بسحّاب. مناسبة للربيع والخريف.',
          fr: 'Bomber en nylon léger coupe-vent, doublure douce et poches zippées. Idéal mi-saison.'
        },
        price: 599, oldPrice: 749, category: 'men', image: 'assets/img/bomber.jpg',
        sizes: ['M', 'L', 'XL'], colors: ['#8a8f7a', '#111111'], stock: 12, featured: false, active: true, createdAt: base - 6000
      },
      {
        id: 'p-cargo',
        name: { ar: 'سروال كارغو واسع', fr: 'Pantalon Cargo Large' },
        desc: {
          ar: 'كارغو بقَصّة واسعة وجيوب جانبية كبيرة، قماش متين كيرجع للقَصّة من بعد الغسيل.',
          fr: 'Cargo à jambe large, grandes poches latérales, toile résistante qui garde sa forme.'
        },
        price: 399, oldPrice: 0, category: 'men', image: 'assets/img/cargo.jpg',
        sizes: ['S', 'M', 'L', 'XL'], colors: ['#111111', '#3a4a63'], stock: 18, featured: true, active: true, createdAt: base - 5000
      },
      {
        id: 'p-caftan',
        name: { ar: 'قفطان مينيمال', fr: 'Caftan Minimal' },
        desc: {
          ar: 'قفطان عصري بقَصّة مستقيمة وتطريز خفيف على الأكمام. قطعة راقية للمناسبات ولا للّبس اليومي.',
          fr: 'Caftan moderne à coupe droite, broderie discrète sur les manches. Élégant pour les occasions comme au quotidien.'
        },
        price: 899, oldPrice: 1090, category: 'women', image: 'assets/img/caftan.jpg',
        sizes: ['S', 'M', 'L', 'XL'], colors: ['#b08a5f', '#f5f2ea'], stock: 9, featured: true, active: true, createdAt: base - 4000
      },
      {
        id: 'p-sneakers',
        name: { ar: 'سنيكرز كريم', fr: 'Sneakers Crème' },
        desc: {
          ar: 'سنيكرز جلد صناعي عالي الجودة، نعل سميك مريح، لون كريمي كيمشي مع كل لبسة.',
          fr: 'Sneakers en cuir végétal, semelle épaisse et confortable, coloris crème facile à porter.'
        },
        price: 699, oldPrice: 849, category: 'accessories', image: 'assets/img/sneakers.jpg',
        sizes: ['40', '41', '42', '43', '44', '45'], colors: ['#f5f2ea'], stock: 15, featured: true, active: true, createdAt: base - 3000
      },
      {
        id: 'p-cap',
        name: { ar: 'كاب بلاك', fr: 'Casquette Noire' },
        desc: {
          ar: 'كاب قطن بلا هيكل، حزام خلفي قابل للتعديل، تصميم بسيط بلا شعارات.',
          fr: 'Casquette en coton non structurée, fermeture réglable, design épuré sans logo.'
        },
        price: 129, oldPrice: 0, category: 'accessories', image: 'assets/img/cap.jpg',
        sizes: ['56', '58', '60'], colors: ['#111111'], stock: 33, featured: false, active: true, createdAt: base - 2000
      },
      {
        id: 'p-knit',
        name: { ar: 'بولي أوفرسايز', fr: 'Pull Oversize' },
        desc: {
          ar: 'بولي تريكو ناعم بلون شوفاني، قَصّة واسعة وأكمام مسدلة. دافي بزاف فالشتا.',
          fr: 'Pull en maille douce coloris avoine, coupe ample et épaules tombantes. Très chaud en hiver.'
        },
        price: 429, oldPrice: 0, category: 'women', image: 'assets/img/knit.jpg',
        sizes: ['S', 'M', 'L'], colors: ['#b08a5f', '#f5f2ea'], stock: 14, featured: false, active: true, createdAt: base - 1000
      }
    ];
  }

  function seedUsers() {
    var now = Date.now();
    return [
      { name: 'Owner', email: 'owner@stor.one', password: 'owner123', role: 'owner', phone: '', createdAt: now - 3000 },
      { name: 'Taha', email: 'admin@stor.one', password: 'admin123', role: 'admin', phone: '', createdAt: now - 2000 },
      { name: 'Client Démo', email: 'client@stor.one', password: 'client123', role: 'client', phone: '+212 6 11 22 33 44', city: 'Casablanca', address: '', createdAt: now - 1000 }
    ];
  }

  /* --------------------------------------------------------------- state */
  function mergeSettings() {
    var defaults = seedSettings();
    var stored = read('settings', null);
    if (!stored) return defaults;
    Object.keys(stored).forEach(function (k) { defaults[k] = stored[k]; });
    return defaults;
  }

  SO.state = {
    settings: mergeSettings(),
    products: read('products', null) || seedProducts(),
    orders: read('orders', []),
    users: read('users', null) || seedUsers(),
    session: read('session', null),
    cart: read('cart', [])
  };

  SO.save = function (slice) {
    return write(slice, SO.state[slice]);
  };

  SO.saveAll = function () {
    write('settings', SO.state.settings);
    write('products', SO.state.products);
    write('orders', SO.state.orders);
    write('users', SO.state.users);
  };

  /* older local data (or a fresh seed) always needs a store owner */
  (function ensureOwner() {
    var hasOwner = SO.state.users.some(function (u) { return u.role === 'owner'; });
    if (!hasOwner && !SO.auth.find('owner@stor.one')) {
      SO.state.users.unshift({
        name: 'Owner', email: 'owner@stor.one', password: 'owner123', role: 'owner', phone: '', createdAt: Date.now()
      });
      SO.save('users');
    }
  })();

  /* --------------------------------------------------------------- utils */
  SO.uid = function (prefix) {
    return (prefix || 'id') + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  };

  SO.esc = function (value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  SO.sym = function () {
    var s = SO.state.settings.sym;
    if (!s) return 'MAD';
    return typeof s === 'string' ? s : (s[SO.lang] || s.ar || s.fr || 'MAD');
  };

  SO.money = function (value) {
    var n = Number(value) || 0;
    var parts = n.toFixed(2).split('.');
    var int = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    var dec = parts[1] === '00' ? '' : '.' + parts[1];
    return int + dec + ' ' + SO.sym();
  };

  SO.date = function (ts) {
    try {
      return new Date(ts).toLocaleDateString(SO.lang === 'ar' ? 'ar-MA' : 'fr-MA', {
        day: '2-digit', month: 'short', year: 'numeric'
      });
    } catch (e) {
      return new Date(ts).toLocaleDateString();
    }
  };

  SO.dateTime = function (ts) {
    try {
      return SO.date(ts) + ' · ' + new Date(ts).toLocaleTimeString(SO.lang === 'ar' ? 'ar-MA' : 'fr-MA', {
        hour: '2-digit', minute: '2-digit'
      });
    } catch (e) {
      return SO.date(ts);
    }
  };

  SO.toast = function (message, kind) {
    var host = document.getElementById('toast-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'toast-host';
      host.className = 'toasts';
      document.body.appendChild(host);
    }
    var el = document.createElement('div');
    el.className = 'toast' + (kind ? ' toast--' + kind : '');
    el.textContent = message;
    host.appendChild(el);
    setTimeout(function () {
      el.classList.add('toast--out');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
    }, 2600);
  };

  SO.applyLang = function (lang) {
    SO.lang = lang === 'fr' ? 'fr' : 'ar';
    localStorage.setItem(PREFIX + 'lang', SO.lang);
    document.documentElement.lang = SO.lang;
    document.documentElement.dir = SO.lang === 'ar' ? 'rtl' : 'ltr';
    if (SO.state.settings && SO.state.settings.accent) {
      document.documentElement.style.setProperty('--accent', SO.state.settings.accent);
    }
  };

  /* ------------------------------------------------------------ catalogue */
  SO.products = {
    active: function () {
      return SO.state.products.filter(function (p) { return p.active !== false; });
    },
    all: function () { return SO.state.products.slice(); },
    byId: function (id) {
      return SO.state.products.filter(function (p) { return p.id === id; })[0] || null;
    },
    upsert: function (product) {
      var idx = -1;
      SO.state.products.forEach(function (p, i) { if (p.id === product.id) idx = i; });
      if (idx > -1) SO.state.products[idx] = product;
      else SO.state.products.unshift(product);
      SO.save('products');
      return product;
    },
    remove: function (id) {
      SO.state.products = SO.state.products.filter(function (p) { return p.id !== id; });
      SO.save('products');
      SO.cart.clean();
    },
    categories: function () {
      var map = {};
      SO.state.products.forEach(function (p) { if (p.active !== false) map[p.category] = (map[p.category] || 0) + 1; });
      return map;
    }
  };

  /* ----------------------------------------------------------------- cart */
  SO.cart = {
    key: function (id, size, color) {
      return [id, size || '', color || ''].join('|');
    },
    all: function () { return SO.state.cart || []; },
    count: function () {
      return (SO.state.cart || []).reduce(function (sum, item) { return sum + (item.qty || 0); }, 0);
    },
    add: function (id, size, color, qty) {
      var product = SO.products.byId(id);
      if (!product) return false;
      var amount = Math.max(1, parseInt(qty, 10) || 1);
      var k = SO.cart.key(id, size, color);
      var found = null;
      SO.state.cart.forEach(function (item) { if (item.key === k) found = item; });
      if (found) found.qty = Math.min(99, found.qty + amount);
      else SO.state.cart.push({ key: k, id: id, size: size || '', color: color || '', qty: amount });
      SO.save('cart');
      return true;
    },
    setQty: function (key, qty) {
      var amount = parseInt(qty, 10);
      if (!amount || amount < 1) return SO.cart.remove(key);
      SO.state.cart.forEach(function (item) { if (item.key === key) item.qty = Math.min(99, amount); });
      SO.save('cart');
    },
    remove: function (key) {
      SO.state.cart = SO.state.cart.filter(function (item) { return item.key !== key; });
      SO.save('cart');
    },
    clean: function () {
      SO.state.cart = SO.state.cart.filter(function (item) { return !!SO.products.byId(item.id); });
      SO.save('cart');
    },
    clear: function () {
      SO.state.cart = [];
      SO.save('cart');
    },
    detailed: function () {
      return SO.state.cart.map(function (item) {
        var product = SO.products.byId(item.id);
        if (!product) return null;
        return {
          key: item.key,
          qty: item.qty,
          size: item.size,
          color: item.color,
          product: product,
          line: product.price * item.qty
        };
      }).filter(Boolean);
    },
    totals: function () {
      var settings = SO.state.cart ? SO.state.settings : SO.state.settings;
      var lines = SO.cart.detailed();
      var subtotal = lines.reduce(function (sum, l) { return sum + l.line; }, 0);
      var freeFrom = Number(settings.freeFrom) || 0;
      var shipping = subtotal === 0 ? 0 : (freeFrom > 0 && subtotal >= freeFrom ? 0 : (Number(settings.shipping) || 0));
      return {
        lines: lines,
        count: SO.cart.count(),
        subtotal: subtotal,
        shipping: shipping,
        total: subtotal + shipping,
        freeFrom: freeFrom,
        missing: freeFrom > 0 && subtotal > 0 && subtotal < freeFrom ? freeFrom - subtotal : 0
      };
    }
  };

  /* --------------------------------------------------------------- orders */
  SO.statuses = ['new', 'confirmed', 'shipped', 'delivered', 'cancelled'];

  SO.orders = {
    all: function () {
      return SO.state.orders.slice().sort(function (a, b) { return b.createdAt - a.createdAt; });
    },
    byId: function (id) {
      return SO.state.orders.filter(function (o) { return o.id === id; })[0] || null;
    },
    create: function (customer) {
      var totals = SO.cart.totals();
      var order = {
        id: SO.uid('ord'),
        ref: 'SO-' + Date.now().toString(36).slice(-5).toUpperCase(),
        items: totals.lines.map(function (l) {
          return {
            id: l.product.id,
            name: { ar: l.product.name.ar, fr: l.product.name.fr },
            image: l.product.image,
            price: l.product.price,
            size: l.size,
            color: l.color,
            qty: l.qty
          };
        }),
        subtotal: totals.subtotal,
        shipping: totals.shipping,
        total: totals.total,
        customer: customer,
        userEmail: (customer.email || '').toLowerCase(),
        status: 'new',
        createdAt: Date.now()
      };
      SO.state.orders.unshift(order);
      SO.save('orders');
      /* decrement stock */
      order.items.forEach(function (item) {
        var product = SO.products.byId(item.id);
        if (product && typeof product.stock === 'number') {
          product.stock = Math.max(0, product.stock - item.qty);
        }
      });
      SO.save('products');
      SO.cart.clear();
      return order;
    },
    setStatus: function (id, status) {
      SO.state.orders.forEach(function (o) { if (o.id === id) o.status = status; });
      SO.save('orders');
    },
    remove: function (id) {
      SO.state.orders = SO.state.orders.filter(function (o) { return o.id !== id; });
      SO.save('orders');
    },
    forUser: function (user) {
      if (!user) return [];
      var email = (user.email || '').toLowerCase();
      var phone = (user.phone || '').replace(/\s+/g, '');
      return SO.orders.all().filter(function (o) {
        var oEmail = (o.userEmail || (o.customer && o.customer.email) || '').toLowerCase();
        var oPhone = ((o.customer && o.customer.phone) || '').replace(/\s+/g, '');
        return (email && oEmail === email) || (phone && oPhone === phone);
      });
    },
    stats: function () {
      var orders = SO.orders.all();
      var valid = orders.filter(function (o) { return o.status !== 'cancelled'; });
      return {
        revenue: valid.reduce(function (sum, o) { return sum + (o.total || 0); }, 0),
        count: orders.length,
        pending: orders.filter(function (o) { return o.status === 'new'; }).length,
        products: SO.state.products.length
      };
    }
  };

  /* ----------------------------------------------------------------- auth */
  SO.auth = {
    current: function () { return SO.state.session; },
    isOwner: function () { return !!SO.state.session && SO.state.session.role === 'owner'; },
    isAdmin: function () {
      var role = SO.state.session && SO.state.session.role;
      return role === 'admin' || role === 'owner';
    },
    ownerCount: function () {
      return SO.state.users.filter(function (u) { return u.role === 'owner'; }).length;
    },
    validEmail: function (email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
    },
    find: function (email) {
      var needle = String(email || '').trim().toLowerCase();
      return SO.state.users.filter(function (u) { return u.email.toLowerCase() === needle; })[0] || null;
    },
    login: function (email, password) {
      var user = SO.auth.find(email);
      if (!user || user.password !== password) return null;
      SO.state.session = { name: user.name, email: user.email, role: user.role, phone: user.phone || '' };
      SO.save('session');
      return SO.state.session;
    },
    register: function (name, email, phone, password) {
      if (SO.auth.find(email)) return { error: 'exists' };
      if (!password || password.length < 6) return { error: 'pass' };
      var user = {
        name: name || 'Client',
        email: String(email).trim(),
        phone: phone || '',
        password: password,
        role: 'client',
        city: '',
        address: ''
      };
      SO.state.users.push(user);
      SO.save('users');
      SO.state.session = { name: user.name, email: user.email, role: 'client', phone: user.phone };
      SO.save('session');
      return { user: SO.state.session };
    },
    createUser: function (data) {
      var email = String(data.email || '').trim();
      if (!SO.auth.validEmail(email)) return { error: 'email' };
      if (SO.auth.find(email)) return { error: 'exists' };
      if (!data.password || String(data.password).length < 6) return { error: 'pass' };
      var user = {
        name: String(data.name || '').trim() || email.split('@')[0],
        email: email,
        phone: String(data.phone || '').trim(),
        password: String(data.password),
        role: data.role === 'owner' || data.role === 'admin' ? data.role : 'client',
        createdAt: Date.now()
      };
      SO.state.users.push(user);
      SO.save('users');
      return { user: user };
    },
    updateUser: function (email, patch) {
      var user = SO.auth.find(email);
      if (!user) return { error: 'missing' };
      if (patch.name != null) user.name = String(patch.name).trim() || user.name;
      if (patch.phone != null) user.phone = String(patch.phone).trim();
      if (patch.role && ['owner', 'admin', 'client'].indexOf(patch.role) > -1) user.role = patch.role;
      if (patch.password) user.password = String(patch.password);
      SO.save('users');
      if (SO.state.session && SO.state.session.email.toLowerCase() === user.email.toLowerCase()) {
        SO.state.session.name = user.name;
        SO.state.session.role = user.role;
        SO.state.session.phone = user.phone;
        SO.save('session');
      }
      return { user: user };
    },
    removeUser: function (email) {
      var needle = String(email || '').toLowerCase();
      SO.state.users = SO.state.users.filter(function (u) { return u.email.toLowerCase() !== needle; });
      SO.save('users');
    },
    logout: function () {
      SO.state.session = null;
      SO.save('session');
    }
  };

  /* ------------------------------------------------------- image helpers */
  SO.compressImage = function (file, maxSize, quality) {
    maxSize = maxSize || 900;
    quality = quality || 0.82;
    return new Promise(function (resolve, reject) {
      if (!file) return reject(new Error('no file'));
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () {
          var scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          var canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          var ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          try {
            resolve(canvas.toDataURL('image/jpeg', quality));
          } catch (e) {
            resolve(reader.result);
          }
        };
        img.onerror = function () { resolve(reader.result); };
        img.src = reader.result;
      };
      reader.onerror = function () { reject(new Error('read error')); };
      reader.readAsDataURL(file);
    });
  };

  /* ---------------------------------------------------------- whatsapp link */
  SO.waLink = function (text) {
    var number = String(SO.state.settings.whatsapp || '').replace(/[^\d]/g, '');
    return 'https://wa.me/' + number + '?text=' + encodeURIComponent(text || '');
  };

  SO.orderText = function (order) {
    var lines = [];
    lines.push('STOR ONE — ' + order.ref);
    order.items.forEach(function (item) {
      var name = (item.name && (item.name.ar || item.name.fr)) || '';
      var opts = [item.size ? 'Taille ' + item.size : '', item.color || ''].filter(Boolean).join(' / ');
      lines.push('• ' + name + (opts ? ' (' + opts + ')' : '') + ' ×' + item.qty + ' — ' + SO.money(item.price * item.qty));
    });
    lines.push(SO.t('total') + ': ' + SO.money(order.total));
    lines.push(order.customer.name + ' · ' + order.customer.phone);
    if (order.customer.city) lines.push(order.customer.city + (order.customer.address ? ' — ' + order.customer.address : ''));
    return lines.join('\n');
  };
})();
