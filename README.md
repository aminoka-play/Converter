# 💱 Currency Converter

Currency Converter is a responsive web application that allows users to convert currencies using current exchange rates. The website provides a simple and intuitive interface for quick currency conversion.

Users can select the currencies they want to convert, enter an amount, and get the converted result. The application also includes conversion history and a dark/light theme switch.

## 🔗 Project Links

- **Live Website:** https://aminoka-play.github.io/Converter/
- **GitHub Repository:** https://github.com/aminoka-play/Converter
- **Figma Design:** https://www.figma.com/design/cAhtMOM5adGpIpDXA76qNm/Currency-Converter-design?node-id=2002-110&t=n1vvB2DiJ96CLkri-1
- **Presentation:** https://www.canva.com/design/DAHdJvlEoxk/IW53EaTUquyUnfQag9suTA/edit

## ✨ Features

- **Currency Conversion:** Convert amounts from one currency to another.
- **Multiple Currencies:** Select different currencies using the From and To fields.
- **Real-Time Exchange Rates:** Get exchange rate data from an external API.
- **Conversion History:** View previous currency conversions.
- **Dark / Light Mode:** Switch between dark and light themes.
- **Responsive Design:** The website adapts to desktop and mobile screen sizes.
- **Simple Interface:** A clean and user-friendly design makes currency conversion easy.

## 🛠 Technologies Used

- **HTML5** - Creates the structure of the website.
- **CSS3** - Handles styling, layout, and responsive design.
- **JavaScript** - Implements currency conversion and interactive features.
- **ExchangeRate-API (open.er-api.com)** - Provides current exchange rate data.
- **Fetch API** - Sends requests to retrieve exchange rates.
- **Google Fonts (Poppins)** - Provides typography for the website.
- **GitHub Pages** - Hosts the website online.

## 🚀 Installation and Launch

No additional libraries or API keys are required.

### 1. Clone the repository

Open your terminal and run:

```bash
git clone https://github.com/aminoka-play/Converter.git
```

### 2. Open the project folder

```bash
cd Converter
```

### 3. Run the website

Open the `index.html` file in your browser.

You can also open the project in Visual Studio Code and use the Live Server extension.

Alternatively, you can start a local server using Python:

```bash
python -m http.server 8000
```

Then open the following address in your browser:

http://localhost:8000

## 🔌 API Integration

The project uses the **ExchangeRate-API** to retrieve exchange rate information.

- **API URL:** https://open.er-api.com
- **API Key:** Not required.
- **Request Method:** HTTP GET.
- **Data Format:** JSON.

JavaScript uses the `fetch()` method to send requests to the API and retrieve exchange rate data.

The browser processes the received data and uses it to calculate the converted currency amount.

## 📁 Project Structure

```text
Converter/
│
├── index.html       # Website structure
├── style.css        # Styles and responsive design
├── script.js        # Currency conversion logic
├── logo.png         # Website logo
└── README.md        # Project documentation
```

## 🌐 Deployment

The project is deployed using **GitHub Pages**.

Live website:

https://aminoka-play.github.io/Converter/

GitHub Pages provides static hosting for the website files. The browser communicates directly with the external API to retrieve exchange rates.

To deploy the project:

1. Open the GitHub repository.
2. Go to Settings.
3. Select Pages.
4. Choose the `main` branch.
5. Select the root folder (`/`).
6. Save the settings.

GitHub Pages automatically publishes the website.

## 👩‍💻 Author

**Amina Anarbaeva**

Group: SCA-25B

College of Ala-Too International University

## 🙏 Credits

- **ExchangeRate-API:** Provides exchange rate information.
- **Google Fonts:** Poppins font family.
- **Figma:** Used for the website design.
- **GitHub Pages:** Website hosting.

---

Made with ❤️ using HTML, CSS, and JavaScript.
