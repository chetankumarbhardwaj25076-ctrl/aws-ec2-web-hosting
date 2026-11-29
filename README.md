☁️ AWS EC2 — Portfolio Website Hosting

<p align="center">
  <img src="https://img.shields.io/badge/AWS-EC2-orange?style=for-the-badge&logo=amazonaws" />
  <img src="https://img.shields.io/badge/Ubuntu-Linux-E95420?style=for-the-badge&logo=ubuntu&logoColor=white" />
  <img src="https://img.shields.io/badge/Nginx-Web%20Server-009639?style=for-the-badge&logo=nginx&logoColor=white" />
  <img src="https://img.shields.io/badge/HTML-CSS-JavaScript-blue?style=for-the-badge" />
</p><p align="center">
  <b>Deploying a Personal Portfolio Website on Amazon Web Services (AWS)</b>
  <br />
  A beginner-friendly cloud computing project demonstrating website hosting using an EC2 virtual server and Nginx.
</p>---

📌 Project Overview

This project demonstrates how to deploy and host a personal portfolio website on Amazon Web Services (AWS) using an Amazon EC2 instance.

The website is developed using HTML, CSS, and JavaScript. It is hosted on an Ubuntu Linux server with the help of the Nginx web server.

The website files are stored in GitHub, cloned onto the EC2 instance, and deployed to the Nginx web directory.

The final website can be accessed through the public IPv4 address of the EC2 instance.

🎯 Project Objectives

- Understand cloud computing and AWS EC2.
- Launch and configure an Ubuntu Linux virtual server.
- Connect to an EC2 instance.
- Install and configure the Nginx web server.
- Use Git to clone a GitHub repository.
- Deploy website files on a cloud server.
- Configure HTTP access through a security group.
- Access the hosted website using a public IP address.

🛠️ Technologies & Tools Used

Technology| Purpose
Amazon Web Services| Cloud platform
Amazon EC2| Virtual server hosting
Ubuntu Linux| Server operating system
Nginx| Web server
Git| Version control
GitHub| Source code hosting
HTML5| Website structure
CSS3| Website styling
JavaScript| Website interactivity

🏗️ Project Architecture

          ┌──────────────────────┐
          │       GitHub         │
          │   Website Source     │
          └──────────┬───────────┘
                     │
                     │ Git Clone
                     ▼
          ┌──────────────────────┐
          │      AWS EC2         │
          │    Ubuntu Linux      │
          │                      │
          │    Nginx Server      │
          └──────────┬───────────┘
                     │
                     │ HTTP (Port 80)
                     ▼
          ┌──────────────────────┐
          │   Web Browser        │
          │  Hosted Portfolio    │
          └──────────────────────┘

📂 Project Structure

aws-ec2-web-hosting/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── screenshots/
    ├── 01-ec2.png
    ├── 02-apt-update.png
    ├── 03-nginx-install.png
    ├── 04-nginx-status.png
    ├── 05-git-clone-files.png
    ├── 06-deployment.png
    └── 07-website.png

⚙️ Implementation Steps

1. Launch an EC2 Instance

- Open the AWS Management Console.
- Navigate to Amazon EC2.
- Launch an Ubuntu Linux instance.
- Configure the required instance settings.
- Configure the security group to allow HTTP traffic on port 80.

2. Connect to the Instance

Connect to the Ubuntu instance using the available EC2 connection method.

3. Update Ubuntu Packages

sudo apt update

4. Install Nginx

sudo apt install nginx -y

5. Start and Enable Nginx

sudo systemctl enable --now nginx

Check the Nginx service:

sudo systemctl status nginx

6. Install Git

sudo apt install git -y

7. Clone the GitHub Repository

git clone https://github.com/chetankumarbhardwaj25076-ctrl/aws-ec2-web-hosting.git

Navigate into the project directory:

cd aws-ec2-web-hosting

View the project files:

ls

8. Deploy the Website

Copy the website files to the Nginx web directory:

sudo cp index.html style.css script.js /var/www/html/

9. Test Nginx Configuration

sudo nginx -t

Reload Nginx:

sudo systemctl reload nginx

10. Access the Website

Open a web browser and enter:

http://3.110.177.114

Note: This is the public IP recorded during deployment. The address may change if the EC2 instance is stopped and started again.

---

📸 Project Screenshots

These screenshots demonstrate the complete AWS EC2 website deployment process.

01 — AWS EC2 Instance

![EC2 Screenshot](https://raw.githubusercontent.com/chetankumarbhardwaj25076-ctrl/aws-ec2-web-hosting/main/screenshots/01-ec2.png)
02 — Ubuntu Package Update

![Ubuntu Update](https://raw.githubusercontent.com/chetankumarbhardwaj25076-ctrl/aws-ec2-web-hosting/main/screenshots/02-apt-update.png)
03 — Nginx Installation

![Nginx Installation](https://raw.githubusercontent.com/chetankumarbhardwaj25076-ctrl/aws-ec2-web-hosting/main/screenshots/03-nginx-install.png)

04 — Nginx Service Status

![Nginx Status](https://raw.githubusercontent.com/chetankumarbhardwaj25076-ctrl/aws-ec2-web-hosting/main/screenshots/04-nginx-status.png)

05 — Git Installation and Repository Cloning

![Git Clone](https://raw.githubusercontent.com/chetankumarbhardwaj25076-ctrl/aws-ec2-web-hosting/main/screenshots/05-git-clone-files.png)

06 — Website Deployment

![Website Deployment](https://raw.githubusercontent.com/chetankumarbhardwaj25076-ctrl/aws-ec2-web-hosting/main/screenshots/06-deployment.png)

07 — Live Portfolio Website
![Live Website](https://raw.githubusercontent.com/chetankumarbhardwaj25076-ctrl/aws-ec2-web-hosting/main/screenshots/07-website.png)

---

🔐 Security Group Configuration

The EC2 security group controls the network traffic allowed to reach the instance.

Type| Port| Purpose
HTTP| 80| Access the website
SSH| 22| Secure remote administration, when configured

Only the access rules required for the project should be enabled. SSH access should be restricted to trusted source addresses.

📚 What I Learned

Through this project, I gained practical experience with:

- Cloud computing fundamentals.
- Launching and managing AWS EC2 instances.
- Working with Ubuntu Linux.
- Installing and managing Nginx.
- Using Git and GitHub.
- Deploying a website on a cloud server.
- Understanding public IP addresses and HTTP.
- Configuring AWS security groups.
- Troubleshooting basic server and deployment issues.

🚀 Future Improvements

- Configure HTTPS using an SSL/TLS certificate.
- Connect a custom domain name.
- Explore automated deployment using GitHub Actions.
- Improve server monitoring and security.
- Explore additional AWS services.

👨‍💻 Project Information

Detail| Information
Project Name| AWS EC2 Website Hosting
Project Type| Cloud Computing
Cloud Platform| Amazon Web Services
Server| Ubuntu Linux
Web Server| Nginx
Frontend| HTML, CSS, JavaScript
Source Code| GitHub
Deployment Method| Git Clone and Nginx
Status| Successfully Deployed

🔗 Repository

GitHub Repository:
"aws-ec2-web-hosting" (https://github.com/chetankumarbhardwaj25076-ctrl/aws-ec2-web-hosting)

---

<p align="center">
  <b>☁️ Built with AWS | Powered by Linux | Hosted with Nginx</b>
  <br />
  <i>Learning Cloud Computing Through Practical Implementation.</i>
</p>
