# 🎣 **Fishing Game - A Fun & Interactive Fishing Experience!** 🎮

## **📖 Overview**
Welcome to the **Fishing Game**, a **full-stack web application** where players can:

✅ **Go Fishing** to catch various types of fish (Common, Rare, Legendary).  
✅ **Buy and Equip Fishing Rods** to increase their fishing success rate.  
✅ **Sell Fish** to earn Skill Points and upgrade their rods.  
✅ **View Leaderboards** and compete with other players.  
✅ **Track Inventory** of rods and fish seamlessly in real-time.  

This game is built using **Node.js, Express, MySQL, Bootstrap**, and modern JavaScript for a **smooth and interactive gaming experience**.

---

## **🛠️ Tech Stack**
| Technology | Description |
|------------|------------|
| **Node.js** | JavaScript runtime |
| **Express.js** | Backend framework |
| **MySQL** | Database |
| **bcrypt** | Secure password hashing with PEPPER |
| **jsonwebtoken (JWT)** | Authentication |
| **Bootstrap** | UI styling for a modern game feel |
| **Fetch API** | Frontend API calls to prevent page reloads |

---

## 🚀 Setup & Installation
- 1️⃣ Clone the Repository
git clone https://github.com/your-username/fishing-game.git
cd fishing-game

- 2️⃣ Install Dependencies
npm install
npm 


- 3️⃣ Set Up Environment Variables
Create a .env file in the root directory and add:
```
DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_DATABASE=your_database_name
TOKEN_SECRET=your_jwt_secret
PEPPER=your_password_pepper
```

- 4️⃣ Run the Application
npm start
**The server will be running at http://localhost:3000.**

## 🛠️ API Endpoints
### 🔹 User Authentication
- POST   /api/users/register   - Register a new user
- POST   /api/users/login      - User login (returns JWT)
- GET    /api/users/profile    - Get user profile info
 ### 🔹 Fishing Features
- GET    /api/fish/equippedRods   - Get the currently equipped rod
- POST   /api/fish/goFishing      - Perform fishing and get a fish
- GET    /api/fish/userFishes     - Retrieve all fish caught by the user
### 🔹 Rods & Inventory
- GET    /api/fish/rods          - Get list of rods available in shop
- POST   /api/fish/buyRod        - Purchase a fishing rod
- GET    /api/fish/userRods      - Get rods owned by the user
- POST   /api/fish/equipRod      - Equip a fishing rod
-DELETE /api/fish/unequipRod/:rod_id - Unequip a fishing rod
###  🔹 Leaderboard
- GET    /api/fish/topFishers/:rarity - Get top fishers based on rarity
###  🔹 Selling Fish
- POST   /api/fish/sellFish      - Sell fish to gain skill points



## 💡 Features & Functionality
- ✅ **Real-Time Inventory Management**: 
The fish inventory updates dynamically without requiring a page refresh.
Players can see their rods, fish collection, and equipped gear instantly.
- ✅ **Fishing Mechanics**: 
Players equip rods before fishing.
Rods have luck attributes that affect the chances of catching rare/legendary fish.
Fish appear dynamically in the inventory right after catching them.
- ✅ **Buying & Equipping Rods**: 
Players purchase rods using skill points earned from selling fish.
Rods are stored in inventory and can be equipped for better fishing outcomes.
Equipped rods are displayed in real-time.
- ✅ **Leaderboard Competition**: 
The leaderboard shows the top players who have caught the most fish.
Leaderboard updates dynamically based on fish rarity.
- ✅ **Selling Fish for Skill Points**: 
Players sell fish based on rarity.
Skill points are awarded depending on the rarity of fish sold.


## Folder Structure

```
bed-ca2-orelativity
├─ public                            
├─ src   
├─ .env                                             
├─ index.js                      
├─ package.json 
├─ package-lock.json                  
└─ README.md                      
```

