// DỮ LIỆU: muốn thêm hàng, chỉ cần thêm một dòng vào PRODUCTS.
const CATS = {
  obst: 'Obst & Gemüse · Rau quả',
  milch: 'Kühlregal · Đồ lạnh',
  getraenke: 'Getränke · Đồ uống',
  essen: 'Lebensmittel · Thực phẩm',
  haushalt: 'Drogerie · Đồ dùng'
};

// [hình, mạo từ, danh từ, câu khi khách mua (Akkusativ), nghĩa, giá €, quầy]
const PRODUCTS = [
  ['🍎','der','Apfel','einen Apfel','quả táo',1,'obst'],
  ['🍌','die','Banane','eine Banane','quả chuối',1,'obst'],
  ['🍊','die','Orange','eine Orange','quả cam',1,'obst'],
  ['🍋','die','Zitrone','eine Zitrone','quả chanh',1,'obst'],
  ['🍅','die','Tomate','eine Tomate','quả cà chua',1,'obst'],
  ['🥒','die','Gurke','eine Gurke','quả dưa chuột',1,'obst'],
  ['🥕','die','Karotte','eine Karotte','củ cà rốt',1,'obst'],
  ['🥔','die','Kartoffel','eine Kartoffel','củ khoai tây',1,'obst'],

  ['🥛','die','Milch','eine Packung Milch','sữa',2,'milch'],
  ['🧀','der','Käse','ein Stück Käse','phô mai',4,'milch'],
  ['🧈','die','Butter','ein Stück Butter','bơ',3,'milch'],
  ['🥚','das','Ei','ein Ei','quả trứng',1,'milch'],
  ['🍦','das','Eis','ein Eis','kem',2,'milch'],

  ['💧','das','Wasser','eine Flasche Wasser','nước',1,'getraenke'],
  ['🧃','der','Saft','eine Packung Saft','nước ép',3,'getraenke'],
  ['☕','der','Kaffee','eine Packung Kaffee','cà phê',6,'getraenke'],
  ['🍵','der','Tee','eine Packung Tee','trà',3,'getraenke'],

  ['🍞','das','Brot','ein Brot','bánh mì',3,'essen'],
  ['🍚','der','Reis','eine Packung Reis','gạo',4,'essen'],
  ['🐟','der','Fisch','einen Fisch','cá',5,'essen'],
  ['🍗','das','Hähnchen','ein Hähnchen','thịt gà',6,'essen'],
  ['🍫','die','Schokolade','eine Tafel Schokolade','sô cô la',2,'essen'],
  ['🍯','der','Honig','ein Glas Honig','mật ong',5,'essen'],

  ['🧼','die','Seife','eine Seife','xà phòng',2,'haushalt'],
  ['🪥','die','Zahnbürste','eine Zahnbürste','bàn chải đánh răng',3,'haushalt'],
  ['🧴','das','Shampoo','eine Flasche Shampoo','dầu gội',4,'haushalt'],
  ['🧽','der','Schwamm','einen Schwamm','miếng bọt biển',1,'haushalt'],
  ['🧻','das','Toilettenpapier','eine Rolle Toilettenpapier','giấy vệ sinh',1,'haushalt']
].map(([icon, art, noun, phrase, vi, price, cat]) => ({ icon, art, noun, phrase, vi, price, cat }));

const CUSTOMERS = [['👨','Herr Weber'], ['👩','Frau Schneider'], ['👵','Frau Wagner'], ['👦','Lukas'], ['👧','Anna']];
