// Set the full width of the bar
let length = 400;

// Capture the percentage
let percent = document.querySelector("text").textContent;
percent = percent.replaceAll("%", "");
percent = parseInt(percent, 10);
percent = percent / 100;
let barWidth = percent * length;

// Grab the CSS rules
const cssRulesList = document.styleSheets[0].cssRules;
let svgActiveRule = cssRulesList[3];

// Update the width
let propertyValue = barWidth + "px";
svgActiveRule.style.setProperty("width", propertyValue);