AWS EC2 Website Hosting Project

1. Project Overview

This project demonstrates how to deploy and host a personal portfolio website on Amazon Web Services (AWS) using an EC2 virtual server.

The website is developed using HTML, CSS and JavaScript. It is hosted on an Ubuntu Linux EC2 instance using the Nginx web server.

The main objective is to understand cloud computing, Linux server management, web hosting and website deployment.

2. Project Objectives

- Create a personal portfolio website.
- Store and manage source code using GitHub.
- Launch an Ubuntu Linux EC2 instance.
- Connect to the EC2 instance using EC2 Instance Connect.
- Install and configure the Nginx web server.
- Deploy website files from GitHub to the EC2 server.
- Access the hosted website using its public IPv4 address.

3. Technologies Used

Technology| Purpose
HTML5| Website structure
CSS3| Website styling
JavaScript| Website interactivity
Ubuntu Linux| EC2 operating system
Amazon EC2| Cloud virtual server
Nginx| Web server
Git| Version control
GitHub| Source code hosting

4. Website Features

- Personal introduction and About section
- Skills and technology section
- Projects showcase
- Responsive website layout
- HTML, CSS and JavaScript implementation

5. Project Folder Structure

aws-ec2-web-hosting/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── screenshots/

6. AWS EC2 Deployment Process

Step 1: Launch EC2 Instance

- Open the AWS Management Console.
- Navigate to Amazon EC2.
- Launch an Ubuntu Linux instance.
- Configure the network and security group.
- Connect using EC2 Instance Connect.

Step 2: Update Ubuntu

sudo apt update

Step 3: Install Nginx

sudo apt install nginx -y

Start Nginx:

sudo systemctl enable --now nginx

Check Nginx status:

sudo systemctl status nginx

Step 4: Install Git

sudo apt install git -y

Check Git installation:

git --version

Step 5: Clone GitHub Repository

git clone https://github.com/chetankumarbhardwaj25076-ctrl/aws-ec2-web-hosting.git

Open the project directory:

cd aws-ec2-web-hosting

Step 6: Deploy Website Files

Copy website files to the Nginx web directory:

sudo cp index.html style.css script.js /var/www/html/

Remove the default Nginx welcome page:

sudo rm -f /var/www/html/index.nginx-debian.html

Step 7: Test Nginx Configuration

sudo nginx -t

Reload Nginx:

sudo systemctl reload nginx

Step 8: Access the Website

Open the EC2 public IPv4 address in a web browser:

http://YOUR_EC2_PUBLIC_IP

Replace "YOUR_EC2_PUBLIC_IP" with the public IPv4 address of your running EC2 instance.

7. Security Group Configuration

Rule| Port| Purpose
SSH| 22| Secure server connection
HTTP| 80| Website access

SSH access is restricted to the appropriate EC2 Instance Connect network range.

HTTP access is configured to allow visitors to open the website.

8. Screenshots and Project Demonstration

Screenshots of the following project stages will be added later:

1. EC2 instance running.
2. Ubuntu terminal and system update.
3. Nginx installation.
4. Nginx service status.
5. Git installation.
6. GitHub repository cloning.
7. Website project files.
8. Website deployment commands.
9. Nginx configuration test.
10. Final website running in the browser.

9. How to Run Locally

Clone the repository:

git clone https://github.com/chetankumarbhardwaj25076-ctrl/aws-ec2-web-hosting.git

Open the project folder and launch "index.html" in a web browser.

10. Current Deployment Status

- Website source code uploaded to GitHub.
- Ubuntu EC2 instance launched.
- Nginx installed and running.
- Git installed.
- GitHub repository cloned successfully.
- Website files deployed to the Nginx web directory.
- Website accessible through the EC2 public IPv4 address over HTTP.

Note: HTTPS/SSL has not been configured yet. The EC2 instance must be running for the website to remain accessible. Its public IPv4 address may change after stopping and starting the instance.

11. Learning Outcomes

Through this project, I learned:

- Basics of Amazon EC2 and cloud computing.
- How to launch and manage a Linux virtual machine.
- Basic Linux terminal commands.
- How to install and manage Nginx.
- How to use Git and GitHub.
- How to deploy a website on an AWS EC2 instance.
- How to configure security groups and HTTP access.

12. Future Improvements

- Configure HTTPS using an SSL certificate and domain name.
- Set up automatic deployment from GitHub.
- Configure a custom domain.
- Improve server security and monitoring.
- Add more interactive website features.

13. Repository Information

Project Name: AWS EC2 Website Hosting

GitHub Repository: https://github.com/chetankumarbhardwaj25076-ctrl/aws-ec2-web-hosting

Technologies: HTML, CSS, JavaScript, Ubuntu Linux, Nginx, AWS EC2 and GitHub.

Project Level: Beginner

Project Status: Main deployment completed.

---

Created as a practical learning project to understand website hosting using Amazon Web Services (AWS).
