import express from "express";
import ejs from "ejs";
import { promises as fs } from "fs";

const app = express();
const PORT = 3000;

//  STATIC
app.use("/img", express.static("img"));
app.use("/public", express.static("public"));

// DATA
const tableData = [
  {
    projectName: "Admin Dashboard",

    user: {
      name: "Baron",
      role: "Admin",
      avatar: "/img/user.jpg"
    },

    sidebar: {
      brand: "Dashboard",
      menu: [
        { text: "Dashboard", icon: "fa-tachometer-alt", url: "/", active: false },
        { text: "Widgets", icon: "fa-th", url: "/widget", active: false },
        { text: "Tables", icon: "fa-table", url: "/table", active: false },
        { text: "Charts", icon: "fa-chart-bar", url: "/chart", active: false }
      ],
      pages: [
        { text: "Sign In", url: "/signin" },
        { text: "Sign Up", url: "/signup" },
        { text: "404 Error", url: "/404", active: true },
        { text: "Blank Page", url: "/blank" }
      ]
    },
    

    error: {
      code: 404,
      title: "Page Not Found",
      message:
        "We’re sorry, the page you have looked for does not exist in our website!"
    },

    footer: {
      siteName: "Your Site Name",
      year: new Date().getFullYear()
    }
  }
];
const siteData = {
  projectName: "Dashboard",
  user: {
    name: "Baron",
    role: "Admin",
    avatar: "/img/user.jpg"
  },
  sidebar: {
    brand: "Dashboard",
    menu: [
      { text: "Dashboard", icon: "fa-tachometer-alt", url: "/", active: false },
      { text: "Widgets", icon: "fa-th", url: "/widget", active: false },
      { text: "Tables", icon: "fa-table", url: "/table", active: false },
      { text: "Charts", icon: "fa-chart-bar", url: "/chart", active: false }
    ],
    pages: [
      { text: "Sign In", url: "/signin", active: false },
      { text: "Sign Up", url: "/signup", active: false },
      { text: "404 Error", url: "/404", active: false },
      { text: "Blank Page", url: "/blank", active: true }
    ]
  },
  pageTitle: "This is blank page",
  footer: {
    siteName: "Your Site Name",
    year: new Date().getFullYear()
  }
};

const chartData = {
  projectName: "Dashboard",
  user: {
    name: "Baron",
    role: "Admin",
    avatar: "/img/user.jpg"
  },
  sidebar: {
    brand: "Dashboard",
    menu: [
      { text: "Dashboard", icon: "fa-tachometer-alt", url: "/", active: false },
      { text: "Widgets", icon: "fa-th", url: "/widget", active: false },
      { text: "Tables", icon: "fa-table", url: "/table", active: false },
      { text: "Charts", icon: "fa-chart-bar", url: "/chart", active: true }
    ],
    pages: [
      { text: "Sign In", url: "/signin", active: false },
      { text: "Sign Up", url: "/signup", active: false },
      { text: "404 Error", url: "/404", active: false },
      { text: "Blank Page", url: "/blank", active: false }
    ]
  },
  charts: [
    { id: "line-chart", title: "Single Line Chart" },
    { id: "salse-revenue", title: "Multiple Line Chart" },
    { id: "bar-chart", title: "Single Bar Chart" },
    { id: "worldwide-sales", title: "Multiple Bar Chart" },
    { id: "pie-chart", title: "Pie Chart" },
    { id: "doughnut-chart", title: "Doughnut Chart" }
  ],
  footer: {
    siteName: "Your Site Name",
    year: new Date().getFullYear()
  }
};

const dashboardData = {
  projectName: 'Admin Dashboard',
  userName: 'Baron',
  userAvatar: 'img/user.jpg',
  userRole: 'Admin',
  sidebarLinks: [
    { text: 'Dashboard', url: 'index.html', icon: 'fa-tachometer-alt', active: true },
    { text: 'Widgets', url: 'widget.html', icon: 'fa-th', active: false },
    { text: 'Tables', url: 'table.html', icon: 'fa-table', active: false },
    { text: 'Charts', url: 'chart.html', icon: 'fa-chart-bar', active: false }
  ],
  pages: [
    { text: 'Sign In', url: 'signin.html' },
    { text: 'Sign Up', url: 'signup.html' },
    { text: '404 Error', url: '404.html' },
    { text: 'Blank Page', url: 'blank.html' }
  ],
  messages: [
    { sender: 'Baron', avatar: 'img/user.jpg', time: '15 minutes ago' },
    { sender: 'Alice', avatar: 'img/user2.jpg', time: '30 minutes ago' },
    { sender: 'John', avatar: 'img/user3.jpg', time: '1 hour ago' }
  ],
  notifications: [
    { text: 'Profile updated', time: '15 minutes ago' },
    { text: 'New user added', time: '30 minutes ago' },
    { text: 'Password changed', time: '1 hour ago' }
  ],
  widgets: [
    { title: 'Today Sale', value: '$1234', icon: 'fa-chart-line' },
    { title: 'Total Sale', value: '$5678', icon: 'fa-chart-bar' },
    { title: 'Today Revenue', value: '$9101', icon: 'fa-chart-area' },
    { title: 'Total Revenue', value: '$11213', icon: 'fa-chart-pie' }
  ],
  recentSales: [
    { date: '01 Jan 2045', invoice: 'INV-0123', customer: 'Baron', amount: '$123', status: 'Paid' },
    { date: '02 Jan 2045', invoice: 'INV-0124', customer: 'Alice', amount: '$456', status: 'Pending' },
    { date: '03 Jan 2045', invoice: 'INV-0125', customer: 'John', amount: '$789', status: 'Paid' }
  ],
  todoList: [
    { task: 'Short task 1', done: false },
    { task: 'Short task 2', done: false },
    { task: 'Short task 3', done: true },
    { task: 'Short task 4', done: false }
  ],
  footerText: 'Your Site Name'
}

//  PAGES
app.get("/signin", async (req, res) => {
  const html = await fs.readFile("./signin.html", "utf8");
  res.send(html);
});

app.get("/signup", async (req, res) => {
  const html = await fs.readFile("./signup.html", "utf8");
  res.send(html);
});

app.get("/404", async (req, res) => {
  const view = await fs.readFile("./404.html", "utf8");
  const html = ejs.render(view, { table: tableData });
  res.send(html);

});

app.get("/chart", async (req, res) => {
  const view = await fs.readFile("./chart.html", "utf8");
  const html = ejs.render(view, { table: chartData });
  res.send(html);
});

app.get("/blank", async (req, res) => {
  const view = await fs.readFile("./blank.html", "utf8");
  const html = ejs.render(view, { table: siteData });
  res.send(html);
});

app.get("/widget", async (req, res) => {
  const html = await fs.readFile("./widget.html", "utf8");
  res.send(html);
});

app.get("/table", async (req, res) => {
  const view = await fs.readFile("./table.html", "utf8");
  res.send(html);
});

app.get("/index", async (req, res) => {
  const view = await fs.readFile("./index.html", "utf8");
  const html = ejs.render(view, {
    projectName: "My Project",
    userName: "Tolmasbek",
    table: dashboardData,
  });
  res.send(html);
});

app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
