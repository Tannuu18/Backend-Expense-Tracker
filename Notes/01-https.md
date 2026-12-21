** npm init -y **
this creates package.json: ID card of my project , ye btaega name, scripts and libraries 

** {
  "name": "expense-tracker",
  "version": "1.0.0",
  "type": "module",
  "main": "src/server.js",
  "scripts": {
    "dev": "node --watch src/server.js"
  }
}
**
module type bnaane se mai "import" use kr skti hu puraane require() ke wajaaye 
dev script - iska mtlb "npm run dev" likhne pe server start hoga and --watch restart krega everytime save hoga jb 


** gitignore ** mei rkha hua kbhi commit nhi hoga 
node_modules bhot bada hai aur wps install ho jaega 
.env secrets hold krta hai toh woh bhi nhi 