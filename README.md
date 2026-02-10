# Chrome-extension-for-time-tracking-and-productivity-analytics-

COMPANY : CODTECH IT SOLUTIONS

NAME : ASHWINI S

INTERN ID : CTISAK58

DOMAIN : FULL STACK WEB DEVELOPMENT

DURATION : 4 WEEKS

MENTOR : NEELA SANTOSH

his project is a Chrome Extension for Time Tracking and Productivity Analytics designed to help users understand how they spend time on websites and improve their daily productivity. The extension automatically tracks the time spent on different websites, categorizes activity, and stores usage data securely using a backend server and database. The main goal of this project is to provide simple yet meaningful productivity insights while demonstrating the integration of frontend extensions with a full backend stack.

The Chrome Extension is responsible for tracking active tabs and monitoring user browsing behavior in real time. It captures information such as website URL, domain name, and time duration spent on each site. The extension runs in the background using Chrome APIs and ensures minimal performance impact on the browser. A clean and simple user interface is provided to display tracked data, helping users visualize their productivity patterns clearly.

For the backend, Node.js and Express.js are used to create a RESTful API that handles data storage and retrieval. The backend receives time tracking data from the Chrome Extension and processes it before storing it in the database. Express middleware is used for routing, request handling, and parsing JSON data. Environment variables are managed using dotenv to keep sensitive information such as database credentials secure and out of the source code.

PostgreSQL is used as the relational database for this project. It stores user activity records, website usage duration, timestamps, and related analytics data. The pg library is used to establish and manage database connections through a connection pool. PostgreSQL was chosen because it is reliable, scalable, and widely used in real-world applications, making this project closer to industry-level practices.

This project also follows good version control and security practices. Git and GitHub are used for source code management, allowing easy collaboration and tracking of changes. Sensitive files like the .env file are excluded from version control using .gitignore to prevent accidental exposure of credentials. This ensures better security and professionalism in project handling.

Overall, this project demonstrates the practical use of web technologies such as Chrome Extensions, JavaScript, Node.js, Express.js, PostgreSQL, and dotenv in a single integrated system. It is suitable for academic projects, internships, and beginner to intermediate level developers who want hands-on experience with full-stack development. The project highlights real-time data tracking, backend communication, database management, and secure configuration practices, making it a strong foundation for building more advanced productivity and analytics applications in the future.

In addition, the project helps users distinguish between productive and unproductive websites by allowing predefined categories or future rule-based classification. Educational, development, and work-related websites can be treated as productive, while excessive social media or entertainment usage can be flagged as unproductive. This classification enables better self-awareness and time management. The architecture is modular, so new features such as charts, weekly reports, user authentication, or cloud deployment can be added easily. The project is structured clearly, making it easy to understand, maintain, and extend for future improvements. It also supports learning, experimentation, and real development.

output:
<img width="1065" height="2295" alt="Image" src="https://github.com/user-attachments/assets/f5b40767-fc61-4b8c-8cb0-03f1a9c688ad" />
