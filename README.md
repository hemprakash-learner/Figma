# Ex09 Event Registration Web Application
## Date:11/12/2026
## REG NO:26016351

## AIM:
To design, develop and deploy a web application for event registration.

## DESIGN STEPS:

### Step 1:
Create a new frame.

### Step 2:
Select any one preset size of your choice.

### Step 3:
Select the shapes you need.

### Step 4:
Import images as needed.

### Step 5:
Create pages based on your need and link them.

### Step 6:

Validate the HTML and CSS code.

### Step 6:

Publish the website in the given URL.

## DESIGN TOOL:
Figma

## CODE:
# Sports Day 2026

## Home Page

### HTML

```html
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta charset="utf-8" />
<link rel="stylesheet" href="globals.css">
<link rel="stylesheet" href="style.css">
</head>
<body>
<div class="element-home" ><div class="status-bar" ><div class="text-wrapper" >9:41</div>
<img class="device-status" src="img/device-status.svg" /></div>
<div class="welcome" ><img class="logo" src="img/logo-1.png" />
<div class="welcome-heading" ><div class="div" >ONE CAMPUS. ENDLESS POSSIBILITIES.</div>
<div class="text-wrapper-2" >SPORTS DAY 2026</div>
<p class="p" >Celebrate Sports. Showcase Your Talent.</p></div>
<img class="sports-illustration" src="img/sports-illustration.svg" />
<div class="welcome-actions" ><div class="REGISTER-NOW" ><div class="text-wrapper-3" >REGISTER NOW</div></div>
<div class="LOGIN" ><div class="text-wrapper-3" >LOGIN</div></div>
<div class="element-events-one" >7 events&nbsp;&nbsp;·&nbsp;&nbsp;One sporting spirit</div></div></div>
<div class="home-indicator" ><p class="text-wrapper-4" >Organised by Saveetha Engineering College</p>
<div class="gesture-indicator" ></div></div></div>
</body>
</html>
```

### CSS

```css
@import url("https://cdnjs.cloudflare.com/ajax/libs/meyer-reset/2.0/reset.min.css");
* {
  -webkit-font-smoothing: antialiased;
  box-sizing: border-box;
}
html,
body {
  margin: 0px;
  min-height: 100%;
}
/* a blue color as a generic focus style */
button:focus-visible {
  outline: 2px solid #4a90e2 !important;
  outline: -webkit-focus-ring-color auto 5px !important;
}
a {
  text-decoration: none;
}
/* @FONTWARNING[{"type": "restricted", "family": "Inter-SemiBold", "weight": "600", "style": "normal", "allowsCrossOrigin": false}] */

@font-face {
  font-family: "Inter-SemiBold";
  src: local("Inter-SemiBold");
}
/* @FONTWARNING[{"type": "restricted", "family": "Inter-Bold", "weight": "700", "style": "normal", "allowsCrossOrigin": false}] */

@font-face {
  font-family: "Inter-Bold";
  src: local("Inter-Bold");
}
/* @FONTWARNING[{"type": "restricted", "family": "Inter-ExtraBold", "weight": "800", "style": "normal", "allowsCrossOrigin": false}] */

@font-face {
  font-family: "Inter-ExtraBold";
  src: local("Inter-ExtraBold");
}
/* @FONTWARNING[{"type": "restricted", "family": "Inter-Regular", "weight": "400", "style": "normal", "allowsCrossOrigin": false}] */

@font-face {
  font-family: "Inter-Regular";
  src: local("Inter-Regular");
}
/* @FONTWARNING[{"type": "restricted", "family": "Inter-Medium", "weight": "500", "style": "normal", "allowsCrossOrigin": false}] */

@font-face {
  font-family: "Inter-Medium";
  src: local("Inter-Medium");
}
.element-home {
  display: flex;
  flex-direction: column;
  height: 844px;
  align-items: flex-start;
  position: relative;
  background-color: #ffffff;
}

.element-home .status-bar {
  display: flex;
  height: 44px;
  align-items: center;
  justify-content: space-between;
  padding: 0px 24px 0px 28px;
  position: relative;
  align-self: stretch;
  width: 100%;
}

.element-home .text-wrapper {
  position: relative;
  width: fit-content;
  font-family: "Inter-SemiBold", Helvetica;
  font-weight: 600;
  color: #152b50;
  font-size: 14px;
  letter-spacing: 0;
  line-height: 19.6px;
  white-space: nowrap;
}

.element-home .device-status {
  position: relative;
  flex: 0 0 auto;
}

.element-home .welcome {
  display: flex;
  flex-direction: column;
  height: 714px;
  align-items: flex-start;
  gap: 20px;
  padding: 8px 24px 0px;
  position: relative;
  align-self: stretch;
  width: 100%;
}

.element-home .logo {
  position: relative;
  width: 346px;
  height: 52px;
  margin-right: -4px;
  aspect-ratio: 6.65;
  object-fit: cover;
}

.element-home .welcome-heading {
  gap: 6px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.element-home .div {
  position: relative;
  align-self: stretch;
  margin-top: -1px;
  font-family: "Inter-Bold", Helvetica;
  font-weight: 700;
  color: #657189;
  font-size: 10px;
  letter-spacing: 1px;
  line-height: 14px;
}

.element-home .text-wrapper-2 {
  position: relative;
  align-self: stretch;
  font-family: "Inter-ExtraBold", Helvetica;
  font-weight: 800;
  color: #152b50;
  font-size: 38px;
  letter-spacing: -1.5px;
  line-height: 39.9px;
}

.element-home .p {
  position: relative;
  align-self: stretch;
  font-family: "Inter-Regular", Helvetica;
  font-weight: 400;
  color: #657189;
  font-size: 13px;
  letter-spacing: 0;
  line-height: 18.2px;
}

.element-home .sports-illustration {
  position: relative;
  width: 342px;
  height: 266px;
}

.element-home .welcome-actions {
  gap: 12px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.element-home .REGISTER-NOW {
  display: flex;
  height: 54px;
  align-items: center;
  justify-content: center;
  position: relative;
  align-self: stretch;
  width: 100%;
  background-color: #ff8c32;
  border-radius: 16px;
}

.element-home .text-wrapper-3 {
  position: relative;
  width: fit-content;
  font-family: "Inter-Bold", Helvetica;
  font-weight: 700;
  color: #152b50;
  font-size: 14px;
  letter-spacing: 0;
  line-height: 19.6px;
  white-space: nowrap;
}

.element-home .LOGIN {
  display: flex;
  height: 54px;
  align-items: center;
  justify-content: center;
  position: relative;
  align-self: stretch;
  width: 100%;
  background-color: #ffffff;
  border-radius: 16px;
  border: 1px solid;
  border-color: #d9dfe9;
}

.element-home .element-events-one {
  position: relative;
  align-self: stretch;
  font-family: "Inter-Medium", Helvetica;
  font-weight: 500;
  color: #657189;
  font-size: 11px;
  text-align: center;
  letter-spacing: 0;
  line-height: 15.4px;
}

.element-home .home-indicator {
  display: flex;
  flex-direction: column;
  height: 86px;
  align-items: center;
  justify-content: flex-end;
  gap: 24px;
  padding: 0px 0px 8px;
  position: relative;
  align-self: stretch;
  width: 100%;
}

.element-home .text-wrapper-4 {
  position: relative;
  align-self: stretch;
  font-family: "Inter-Medium", Helvetica;
  font-weight: 500;
  color: #657189;
  font-size: 10px;
  text-align: center;
  letter-spacing: 0;
  line-height: 14px;
}

.element-home .gesture-indicator {
  position: relative;
  width: 134px;
  height: 5px;
  background-color: #152b50;
  border-radius: 3px;
}
```

## Explore Events Page

### HTML

```html
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta charset="utf-8" />
<link rel="stylesheet" href="globals.css">
<link rel="stylesheet" href="style.css">
</head>
<body>
<div class="element-explore-events" ><div class="status-bar" ><div class="text-wrapper" >9:41</div>
<img class="device-status" src="img/device-status.svg" /></div>
<div class="app-header" ><div class="back" ><div class="back-arrow" ><div class="group" ><img class="vector" src="img/vector-4.svg" /></div></div></div>
<div class="div" >SPORTS DAY 2026</div></div>
<div class="scroll-viewport" ><div class="page-body" ><div class="events-introduction" ><div class="text-wrapper-2" >FIND YOUR STRENGTH</div>
<div class="text-wrapper-3" >Explore Sports Events</div>
<p class="your-moment-starts" >Your moment starts here. Pick your sport<br/>and bring your best to the field.</p></div>
<div class="event-count" ><div class="text-wrapper-4" >ALL EVENTS</div>
<div class="text-wrapper-5" >7 sports to explore</div></div>
<div class="sports-event-list" ><div class="div-2" ><img class="cricket-icon-tile" src="img/cricket-icon-tile.svg" />
<div class="div-3" ><div class="text-wrapper-6" >TEAM SPORT</div>
<div class="text-wrapper-7" >Cricket</div>
<p class="p" >Strategy, teamwork and big hits.<br/>Own the pitch together.</p>
<div class="div-4" ><div class="text-wrapper-8" >Select Event</div>
<div class="text-wrapper-9" >→</div></div></div></div>
<div class="div-2" ><div class="div-wrapper" ><div class="badminton-sports" ><div class="group-2" ><img class="img" src="img/vector-9.svg" />
<img class="vector-2" src="img/vector-6.svg" /></div></div></div>
<div class="div-3" ><div class="text-wrapper-6" >RACQUET SPORT</div>
<div class="text-wrapper-7" >Badminton</div>
<p class="p" >Quick feet. Sharp reflexes.<br/>Make every rally count.</p>
<div class="div-4" ><div class="text-wrapper-8" >Select Event</div>
<div class="text-wrapper-9" >→</div></div></div></div>
<div class="div-2" ><div class="div-wrapper" ><div class="group-wrapper" ><div class="vector-wrapper" ><img class="vector-3" src="img/vector-2.svg" /></div></div></div>
<div class="div-3" ><div class="text-wrapper-6" >TEAM SPORT</div>
<div class="text-wrapper-7" >Volleyball</div>
<p class="p" >Serve strong, rise together.<br/>Play for every point.</p>
<div class="div-4" ><div class="text-wrapper-8" >Select Event</div>
<div class="text-wrapper-9" >→</div></div></div></div>
<div class="div-2" ><div class="div-wrapper" ><div class="group-wrapper" ><div class="group-3" ><img class="vector-4" src="img/vector-11.svg" />
<img class="vector-5" src="img/vector-8.svg" /></div></div></div>
<div class="div-3" ><div class="text-wrapper-6" >TRACK · SPRINT</div>
<div class="text-wrapper-7" >100 MTS</div>
<p class="p" >One straight. Pure speed.<br/>Give it everything you have.</p>
<div class="div-4" ><div class="text-wrapper-8" >Select Event</div>
<div class="text-wrapper-9" >→</div></div></div></div>
<div class="div-2" ><div class="div-wrapper" ><div class="group-wrapper" ><div class="group-3" ><img class="vector-4" src="img/vector-7.svg" />
<img class="vector-5" src="img/image.svg" /></div></div></div>
<div class="div-3" ><div class="text-wrapper-6" >TRACK · SPRINT</div>
<div class="text-wrapper-7" >200 MTS</div>
<p class="p" >Power through the curve.<br/>Finish ahead of the pack.</p>
<div class="div-4" ><div class="text-wrapper-8" >Select Event</div>
<div class="text-wrapper-9" >→</div></div></div></div>
<div class="div-2" ><div class="div-wrapper" ><div class="group-wrapper" ><div class="group-3" ><img class="vector-4" src="img/vector-5.svg" />
<img class="vector-5" src="img/vector.svg" /></div></div></div>
<div class="div-3" ><div class="text-wrapper-6" >TRACK · SPRINT</div>
<div class="text-wrapper-7" >400 MTS</div>
<p class="p" >One lap to leave your mark.<br/>Find your finishing kick.</p>
<div class="div-4" ><div class="text-wrapper-8" >Select Event</div>
<div class="text-wrapper-9" >→</div></div></div></div>
<div class="div-2" ><div class="div-wrapper" ><div class="group-wrapper" ><div class="group-4" ></div></div></div>
<div class="div-3" ><div class="text-wrapper-6" >TRACK · TEAM</div>
<div class="text-wrapper-7" >4 × 100 Relay</div>
<p class="p" >Four runners. One ambition.<br/>Pass the baton to victory.</p>
<div class="div-4" ><div class="text-wrapper-8" >Select Event</div>
<div class="text-wrapper-9" >→</div></div></div></div></div></div></div>
<div class="home-indicator" ><div class="gesture-indicator" ></div></div></div>
</body>
</html>
```

### CSS

```css
@import url("https://cdnjs.cloudflare.com/ajax/libs/meyer-reset/2.0/reset.min.css");
* {
  -webkit-font-smoothing: antialiased;
  box-sizing: border-box;
}
html,
body {
  margin: 0px;
  min-height: 100%;
}
/* a blue color as a generic focus style */
button:focus-visible {
  outline: 2px solid #4a90e2 !important;
  outline: -webkit-focus-ring-color auto 5px !important;
}
a {
  text-decoration: none;
}
/* @FONTWARNING[{"type": "restricted", "family": "Inter-SemiBold", "weight": "600", "style": "normal", "allowsCrossOrigin": false}] */

@font-face {
  font-family: "Inter-SemiBold";
  src: local("Inter-SemiBold");
}
/* @FONTWARNING[{"type": "restricted", "family": "Inter-Bold", "weight": "700", "style": "normal", "allowsCrossOrigin": false}] */

@font-face {
  font-family: "Inter-Bold";
  src: local("Inter-Bold");
}
/* @FONTWARNING[{"type": "restricted", "family": "Inter-Regular", "weight": "400", "style": "normal", "allowsCrossOrigin": false}] */

@font-face {
  font-family: "Inter-Regular";
  src: local("Inter-Regular");
}
/* @FONTWARNING[{"type": "restricted", "family": "Inter-Medium", "weight": "500", "style": "normal", "allowsCrossOrigin": false}] */

@font-face {
  font-family: "Inter-Medium";
  src: local("Inter-Medium");
}


.element-explore-events {
  display: flex;
  flex-direction: column;
  height: 844px;
  align-items: flex-start;
  position: relative;
  background-color: #f6f8fc;
}

.element-explore-events .status-bar {
  display: flex;
  height: 44px;
  align-items: center;
  justify-content: space-between;
  padding: 0px 24px 0px 28px;
  position: relative;
  align-self: stretch;
  width: 100%;
}

.element-explore-events .text-wrapper {
  position: relative;
  width: fit-content;
  font-family: "Inter-SemiBold", Helvetica;
  font-weight: 600;
  color: #152b50;
  font-size: 14px;
  letter-spacing: 0;
  line-height: 19.6px;
  white-space: nowrap;
}

.element-explore-events .device-status {
  position: relative;
  flex: 0 0 auto;
}

.element-explore-events .app-header {
  display: flex;
  height: 64px;
  align-items: center;
  gap: 12px;
  padding: 0px 24px;
  position: relative;
  align-self: stretch;
  width: 100%;
}

.element-explore-events .back {
  display: flex;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  position: relative;
  background-color: #ffffff;
  border-radius: 12px;
  overflow: hidden;
}

.element-explore-events .back-arrow {
  position: relative;
  width: 24px;
  height: 24px;
}

.element-explore-events .group {
  position: relative;
  width: 25.00%;
  height: 50.00%;
  top: 25.00%;
  left: 33.33%;
  display: flex;
}

.element-explore-events .vector {
  flex: 1;
  width: 7.8px;
}

.element-explore-events .div {
  position: relative;
  flex: 1;
  font-family: "Inter-Bold", Helvetica;
  font-weight: 700;
  color: #152b50;
  font-size: 11px;
  letter-spacing: 0;
  line-height: 15.4px;
}

.element-explore-events .scroll-viewport {
  display: flex;
  flex-direction: column;
  height: 708px;
  align-items: flex-start;
  position: relative;
  align-self: stretch;
  width: 100%;
  overflow: hidden;
  overflow-y: scroll;
}

.element-explore-events .scroll-viewport::-webkit-scrollbar {
  width: 0;
  display: none;
}

.element-explore-events .page-body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  padding: 16px 24px 32px;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.element-explore-events .events-introduction {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.element-explore-events .text-wrapper-2 {
  position: relative;
  align-self: stretch;
  margin-top: -1px;
  font-family: "Inter-Bold", Helvetica;
  font-weight: 700;
  color: #8c4a18;
  font-size: 10px;
  letter-spacing: 1.2px;
  line-height: 14px;
}

.element-explore-events .text-wrapper-3 {
  position: relative;
  align-self: stretch;
  font-family: "Inter-Bold", Helvetica;
  font-weight: 700;
  color: #152b50;
  font-size: 28px;
  letter-spacing: 0;
  line-height: 39.2px;
}

.element-explore-events .your-moment-starts {
  position: relative;
  align-self: stretch;
  font-family: "Inter-Regular", Helvetica;
  font-weight: 400;
  color: #657189;
  font-size: 13px;
  letter-spacing: 0;
  line-height: 18.2px;
}

.element-explore-events .event-count {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.element-explore-events .text-wrapper-4 {
  position: relative;
  flex: 1;
  margin-top: -1px;
  font-family: "Inter-Bold", Helvetica;
  font-weight: 700;
  color: #657189;
  font-size: 10px;
  letter-spacing: 0;
  line-height: 14px;
}

.element-explore-events .text-wrapper-5 {
  position: relative;
  width: fit-content;
  margin-top: -1px;
  font-family: "Inter-Medium", Helvetica;
  font-weight: 500;
  color: #657189;
  font-size: 11px;
  letter-spacing: 0;
  line-height: 15.4px;
  white-space: nowrap;
}

.element-explore-events .sports-event-list {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  position: relative;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
}

.element-explore-events .div-2 {
  gap: 14px;
  padding: 18px 16px;
  align-self: stretch;
  width: 100%;
  flex: 0 0 auto;
  background-color: #ffffff;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid;
  border-color: #e8ecf3;
  box-shadow: 0px 4px 12px #14284c0a;
  display: flex;
  align-items: flex-start;
  position: relative;
}

.element-explore-events .cricket-icon-tile {
  position: relative;
  width: 56px;
  height: 56px;
}

.element-explore-events .div-3 {
  flex-direction: column;
  gap: 5px;
  flex: 1;
  flex-grow: 1;
  display: flex;
  align-items: flex-start;
  position: relative;
}

.element-explore-events .text-wrapper-6 {
  position: relative;
  align-self: stretch;
  margin-top: -1px;
  font-family: "Inter-Bold", Helvetica;
  font-weight: 700;
  color: #8c4a18;
  font-size: 8px;
  letter-spacing: 0.7px;
  line-height: 11.2px;
}

.element-explore-events .text-wrapper-7 {
  position: relative;
  align-self: stretch;
  font-family: "Inter-Bold", Helvetica;
  font-weight: 700;
  color: #152b50;
  font-size: 18px;
  letter-spacing: 0;
  line-height: 25.2px;
}

.element-explore-events .p {
  position: relative;
  align-self: stretch;
  font-family: "Inter-Regular", Helvetica;
  font-weight: 400;
  color: #657189;
  font-size: 11px;
  letter-spacing: 0;
  line-height: 15.4px;
}

.element-explore-events .div-4 {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  position: relative;
  flex: 0 0 auto;
  background-color: #152b50;
  border-radius: 9px;
  overflow: hidden;
}

.element-explore-events .text-wrapper-8 {
  position: relative;
  width: fit-content;
  font-family: "Inter-Bold", Helvetica;
  font-weight: 700;
  color: #ffffff;
  font-size: 12px;
  letter-spacing: 0;
  line-height: 16.8px;
  white-space: nowrap;
}

.element-explore-events .text-wrapper-9 {
  position: relative;
  width: fit-content;
  margin-top: -1px;
  font-family: "Inter-SemiBold", Helvetica;
  font-weight: 600;
  color: #ffffff;
  font-size: 16px;
  letter-spacing: 0;
  line-height: 22.4px;
  white-space: nowrap;
}

.element-explore-events .div-wrapper {
  display: flex;
  flex-direction: column;
  width: 56px;
  height: 56px;
  align-items: center;
  justify-content: center;
  position: relative;
  background-color: #fff0e4;
  border-radius: 16px;
  overflow: hidden;
}

.element-explore-events .badminton-sports {
  position: relative;
  width: 32px;
  height: 32px;
  overflow: hidden;
}

.element-explore-events .group-2 {
  position: relative;
  width: 92.13%;
  height: 94.17%;
  top: -2.51%;
}

.element-explore-events .img {
  position: absolute;
  width: 100.00%;
  height: 100%;
  top: 0;
  left: 0;
}

.element-explore-events .vector-2 {
  position: absolute;
  width: 94.98%;
  height: 75.21%;
  top: 24.79%;
  left: 5.02%;
}

.element-explore-events .group-wrapper {
  position: relative;
  width: 32px;
  height: 32px;
}

.element-explore-events .vector-wrapper {
  position: relative;
  width: 83.33%;
  height: 83.33%;
  top: 8.33%;
  left: 8.33%;
  display: flex;
  background-image: url(./img/vector-10.svg);
  background-size: 100% 100%;
}

.element-explore-events .vector-3 {
  flex: 1;
  width: 25.33px;
}

.element-explore-events .group-3 {
  position: relative;
  width: 83.33%;
  height: 85.42%;
  top: 6.25%;
  left: 8.33%;
}

.element-explore-events .vector-4 {
  position: absolute;
  width: 45.00%;
  height: 100%;
  top: 0;
  left: 55.00%;
}

.element-explore-events .vector-5 {
  position: absolute;
  width: 100%;
  height: 78.05%;
  top: 21.95%;
  left: 0;
}

.element-explore-events .group-4 {
  position: relative;
  width: 83.33%;
  height: 83.33%;
  top: 8.33%;
  left: 8.33%;
  background-image: url(./img/vector-3.svg);
  background-size: 100% 100%;
}

.element-explore-events .home-indicator {
  display: flex;
  flex-direction: column;
  height: 28px;
  align-items: center;
  justify-content: flex-end;
  padding: 0px 0px 8px;
  position: relative;
  align-self: stretch;
  width: 100%;
}

.element-explore-events .gesture-indicator {
  position: relative;
  width: 134px;
  height: 5px;
  background-color: #152b50;
  border-radius: 3px;
}
```

## Event Registration Page

### HTML

```html
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta charset="utf-8" />
<link rel="stylesheet" href="globals.css">
<link rel="stylesheet" href="style.css">
</head>
<body>
<div class="element-event" ><div class="status-bar" ><div class="text-wrapper" >9:41</div>
<img class="device-status" src="img/device-status.svg" /></div>
<div class="app-header" ><div class="back" ><div class="back-arrow" ><div class="group" ><img class="vector" src="img/vector.svg" /></div></div></div>
<div class="div" >REGISTRATION</div></div>
<div class="scroll-viewport" ><div class="page-body" ><div class="div-2" ><div class="text-wrapper-2" >Event Registration</div>
<p class="p" >Step onto the field. Start with your details.</p></div>
<div class="personal-details" ><div class="text-wrapper-3" >01&nbsp;&nbsp;/&nbsp;&nbsp;YOUR DETAILS</div>
<div class="div-2" ><div class="text-wrapper-4" >Full Name</div>
<div class="div-3" ><div class="text-wrapper-5" >Enter your full name</div></div></div>
<div class="div-2" ><div class="text-wrapper-4" >Register Number</div>
<div class="div-3" ><div class="text-wrapper-5" >Enter your register number</div></div></div>
<div class="div-2" ><div class="text-wrapper-4" >Department</div>
<div class="div-3" ><div class="text-wrapper-5" >Select department</div>
<div class="text-wrapper-6" >⌄</div></div></div>
<div class="div-2" ><div class="text-wrapper-4" >Year of Study</div>
<div class="div-3" ><div class="text-wrapper-5" >Select year</div>
<div class="text-wrapper-6" >⌄</div></div></div>
<div class="div-2" ><div class="text-wrapper-4" >Email Address</div>
<div class="div-3" ><div class="text-wrapper-5" >you@example.com</div></div></div>
<div class="div-2" ><div class="text-wrapper-4" >Phone Number</div>
<div class="div-3" ><div class="text-wrapper-5" >+91&nbsp;&nbsp;Enter your phone number</div></div></div>
<div class="div-2" ><div class="text-wrapper-4" >Gender</div>
<div class="div-3" ><div class="text-wrapper-5" >Select gender</div>
<div class="text-wrapper-6" >⌄</div></div></div></div>
<div class="event-selection" ><div class="text-wrapper-3" >02&nbsp;&nbsp;/&nbsp;&nbsp;CHOOSE YOUR EVENTS</div>
<div class="text-wrapper-7" >Event Selection</div>
<p class="text-wrapper-8" >Select one or more events you’d love to play.</p>
<div class="div-2" ><div class="div-4" ><div class="checkbox" ></div>
<div class="label" >Cricket</div></div>
<div class="div-4" ><div class="checkbox" ></div>
<div class="label" >Badminton</div></div>
<div class="div-4" ><div class="checkbox" ></div>
<div class="label" >Volleyball</div></div>
<div class="div-4" ><div class="checkbox" ></div>
<div class="label" >100 MTS</div></div>
<div class="div-4" ><div class="checkbox" ></div>
<div class="label" >200 MTS</div></div>
<div class="div-4" ><div class="checkbox" ></div>
<div class="label" >400 MTS</div></div>
<div class="div-4" ><div class="checkbox" ></div>
<div class="label" >4 × 100 Relay</div></div></div></div>
<div class="registration-actions" ><div class="submit-registration" ><div class="primary-action" >Submit Registration</div></div>
<p class="text-wrapper-9" >Your details are used only for Sports Day coordination.</p>
<div class="back-to-events" ><div class="back-2" >←&nbsp;&nbsp;Back</div></div></div></div></div>
<div class="home-indicator" ><div class="gesture-indicator" ></div></div></div>
</body>
</html>
```

### CSS

```css
:root {
  --font-family-inter: 'Inter', sans-serif;
  --text-rgb-21-43-80: rgba(21, 43, 80, 1);
  --text-rgb-101-113-137: rgba(101, 113, 137, 1);
  --text-rgb-140-74-24: rgba(140, 74, 24, 1);
}

.text-rgb-21-43-80 {
  color: var(--text-rgb-21-43-80);
}

.text-rgb-101-113-137 {
  color: var(--text-rgb-101-113-137);
}

.text-rgb-140-74-24 {
  color: var(--text-rgb-140-74-24);
}

/* CSS Reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
}

img {
  max-width: 100%;
  height: auto;
}

/* Prototype Links */
a.prototype-link {
  text-decoration: none;
  color: inherit;
  display: contents;
}

.text-3 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 14px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.vector-7 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.group-6 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.cellular-signal-5 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.vector-10 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.vector-11 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  fill: rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.group-9 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.wi-fi-8 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.vector-14 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.vector-15 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.vector-16 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  fill: rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.group-13 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.battery-12 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.device-status-4 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 6px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.status-bar-2 {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 0px 24px 0px 28px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
}

.vector-21 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.group-20 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.back-arrow-19 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.back-18 {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 10.256410256410255%;
  background-color: rgba(255, 255, 255, 1);
  border-radius: 12px;
}

.text-22 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 11px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.app-header-17 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  gap: 12px;
  padding: 0px 24px 0px 24px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
}

.text-26 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 28px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-27 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.node-25 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 8px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.text-29 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 10px;
  letter-spacing: 1px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-140-74-24);
}

.text-31 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 12px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-33 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.input-surface-32 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding: 0px 16px 0px 16px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 255, 255, 1);
  border: 1px solid rgba(220, 227, 237, 1);
  border-radius: 14px;
}

.form-field {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 8px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.text-35 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 12px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-37 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.input-surface-36 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding: 0px 16px 0px 16px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 255, 255, 1);
  border: 1px solid rgba(220, 227, 237, 1);
  border-radius: 14px;
}

.text-39 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 12px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-41 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.text-42 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 500;
  font-size: 18px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.dropdown-control-40 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding: 0px 16px 0px 16px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 255, 255, 1);
  border: 1px solid rgba(220, 227, 237, 1);
  border-radius: 14px;
}

.department-dropdown-default {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 8px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.text-44 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 12px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-46 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.text-47 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 500;
  font-size: 18px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.dropdown-control-45 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding: 0px 16px 0px 16px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 255, 255, 1);
  border: 1px solid rgba(220, 227, 237, 1);
  border-radius: 14px;
}

.state-default {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 8px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.text-49 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 12px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-51 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.input-surface-50 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding: 0px 16px 0px 16px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 255, 255, 1);
  border: 1px solid rgba(220, 227, 237, 1);
  border-radius: 14px;
}

.text-53 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 12px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-55 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.input-surface-54 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding: 0px 16px 0px 16px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 255, 255, 1);
  border: 1px solid rgba(220, 227, 237, 1);
  border-radius: 14px;
}

.text-57 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 12px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-59 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.text-60 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 500;
  font-size: 18px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.dropdown-control-58 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding: 0px 16px 0px 16px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 255, 255, 1);
  border: 1px solid rgba(220, 227, 237, 1);
  border-radius: 14px;
}

.personal-details-28 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 16px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.text-62 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 10px;
  letter-spacing: 1px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-140-74-24);
}

.text-63 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 20px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-64 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 12px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.checkbox-67 {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 5.847953216374268%;
  background-color: rgba(255, 255, 255, 1);
  border: 1.5px solid rgba(182, 193, 210, 1);
  border-radius: 5px;
}

.text-68 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 500;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.state-unchecked {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  gap: 12px;
  padding: 12px 14px 12px 14px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 255, 255, 1);
  border: 1px solid rgba(223, 229, 238, 1);
  border-radius: 12px;
}

.checkbox-70 {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 5.847953216374268%;
  background-color: rgba(255, 255, 255, 1);
  border: 1.5px solid rgba(182, 193, 210, 1);
  border-radius: 5px;
}

.text-71 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 500;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.checkbox-73 {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 5.847953216374268%;
  background-color: rgba(255, 255, 255, 1);
  border: 1.5px solid rgba(182, 193, 210, 1);
  border-radius: 5px;
}

.text-74 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 500;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.checkbox-76 {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 5.847953216374268%;
  background-color: rgba(255, 255, 255, 1);
  border: 1.5px solid rgba(182, 193, 210, 1);
  border-radius: 5px;
}

.text-77 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 500;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.checkbox-79 {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 5.847953216374268%;
  background-color: rgba(255, 255, 255, 1);
  border: 1.5px solid rgba(182, 193, 210, 1);
  border-radius: 5px;
}

.text-80 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 500;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.checkbox-82 {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 5.847953216374268%;
  background-color: rgba(255, 255, 255, 1);
  border: 1.5px solid rgba(182, 193, 210, 1);
  border-radius: 5px;
}

.text-83 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 500;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.checkbox-85 {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 5.847953216374268%;
  background-color: rgba(255, 255, 255, 1);
  border: 1.5px solid rgba(182, 193, 210, 1);
  border-radius: 5px;
}

.text-86 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 500;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.event-checkboxes-65 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 8px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.event-selection-61 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 10px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.text-89 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 14px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.button-primary {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 140, 50, 1);
  border-radius: 16px;
}

.text-90 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: center;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 10px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.text-92 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.back-to-events-91 {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: flex-start;
  padding: 6px 0px 0px 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
}

.registration-actions-87 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 12px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.page-body-24 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 24px;
  padding: 16px 24px 32px 24px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.scroll-viewport-23 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
}

.gesture-indicator-94 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  background-color: rgba(21, 43, 80, 1);
  border-radius: 3px;
}

.home-indicator-93 {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  padding: 0px 0px 8px 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
}

.node-1 {
@media (max-width: 1440px) {
  .node-1 {
    padding-left: 24px;
    padding-right: 24px;
  }
}

@media (max-width: 768px) {
  .node-1 {
    padding-left: 16px;
    padding-right: 16px;
  }
}
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 0px;
  width: 100%;
  min-height: 100vh;
  margin: 0 auto;
  max-width: 390px;
  flex-grow: 0;
  flex-shrink: 1;
  background-color: rgba(246, 248, 252, 1);
}
```

## Login Page

### HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Exported from Figma">
  <title>Exported Figma Design</title>
  <link href="https://fonts.googleapis.com/css?family=Inter&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="styles.css">
</head>
<body>
<div class="04-login-1">
<div class="status-bar-2">
<p class="text-3"><span class="text-rgb-21-43-80">9:41</span></p>
<div class="device-status-4">
<div class="cellular-signal-5">
<div class="group-6">
<img src="images/vector-7.svg" class="vector-7" alt="vector" />
</div>
</div>
<div class="wi-fi-8">
<div class="group-9">
<img src="images/vector-10.svg" class="vector-10" alt="vector" />
<img src="images/vector-11.svg" class="vector-11" alt="vector" />
</div>
</div>
<div class="battery-12">
<div class="group-13">
<img src="images/vector-14.svg" class="vector-14" alt="vector" />
<img src="images/vector-15.svg" class="vector-15" alt="vector" />
<img src="images/vector-16.svg" class="vector-16" alt="vector" />
</div>
</div>
</div>
</div>
<div class="app-header-17">
<div class="back-18">
<div class="back-arrow-19">
<div class="group-20">
<img src="images/vector-21.svg" class="vector-21" alt="vector" />
</div>
</div>
</div>
<p class="text-22"><span class="text-rgb-21-43-80">WELCOME BACK</span></p>
</div>
<div class="scroll-viewport-23">
<div class="page-body-24">
<div class="login-introduction-25">
<p class="text-26"><span class="text-rgb-140-74-24">THE NEXT WIN IS YOURS</span></p>
<p class="text-27"><span class="text-rgb-21-43-80">Welcome back,
champion.</span></p>
<p class="text-28"><span class="text-rgb-101-113-137">Log in to explore events and get ready
to give your best.</span></p>
</div>
<div class="login-fields-29">
<div class="form-field">
<p class="text-31"><span class="text-rgb-21-43-80">Register Number</span></p>
<div class="input-surface-32">
<p class="text-33"><span class="text-rgb-101-113-137">Enter your register number</span></p>
</div>
</div>
<div class="form-field">
<p class="text-35"><span class="text-rgb-21-43-80">Password</span></p>
<div class="input-surface-36">
<p class="text-37"><span class="text-rgb-101-113-137">Enter your password</span></p>
</div>
</div>
</div>
<div class="login-actions-38">
<div class="button-primary">
<p class="text-40"><span class="text-rgb-21-43-80">LOGIN</span></p>
</div>
<p class="text-41"><span class="text-rgb-101-113-137">New to Sports Day?</span></p>
<div class="node-42">
<p class="text-43"><span class="text-rgb-21-43-80">Create your registration</span></p>
</div>
</div>
<div class="college-login-note-44">
<p class="text-45"><span class="text-rgb-21-43-80">ONE CAMPUS. ONE TEAM.</span></p>
<p class="text-46"><span class="text-rgb-101-113-137">Your college sporting journey starts here.</span></p>
</div>
</div>
</div>
<div class="home-indicator-47">
<div class="gesture-indicator-48"></div>
</div>
</div>

</body>
</html>
```

### CSS

```css
:root {
  --font-family-inter: 'Inter', sans-serif;
  --text-rgb-21-43-80: rgba(21, 43, 80, 1);
  --text-rgb-140-74-24: rgba(140, 74, 24, 1);
  --text-rgb-101-113-137: rgba(101, 113, 137, 1);
}

.text-rgb-21-43-80 {
  color: var(--text-rgb-21-43-80);
}

.text-rgb-140-74-24 {
  color: var(--text-rgb-140-74-24);
}

.text-rgb-101-113-137 {
  color: var(--text-rgb-101-113-137);
}

/* CSS Reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
}

img {
  max-width: 100%;
  height: auto;
}

/* Prototype Links */
a.prototype-link {
  text-decoration: none;
  color: inherit;
  display: contents;
}

.text-3 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 14px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.vector-7 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.group-6 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.cellular-signal-5 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.vector-10 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.vector-11 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  fill: rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.group-9 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.wi-fi-8 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.vector-14 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.vector-15 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.vector-16 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  fill: rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.group-13 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.battery-12 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.device-status-4 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 6px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.status-bar-2 {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 0px 24px 0px 28px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
}

.vector-21 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.group-20 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.back-arrow-19 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.back-18 {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 10.256410256410255%;
  background-color: rgba(255, 255, 255, 1);
  border-radius: 12px;
}

.text-22 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 11px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.app-header-17 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  gap: 12px;
  padding: 0px 24px 0px 24px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
}

.text-26 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 10px;
  letter-spacing: 1px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-140-74-24);
}

.text-27 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 34px;
  line-height: 114.99999761581421%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-28 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 14px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.login-introduction-25 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 12px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.text-31 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 12px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-33 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.input-surface-32 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding: 0px 16px 0px 16px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 255, 255, 1);
  border: 1px solid rgba(220, 227, 237, 1);
  border-radius: 14px;
}

.form-field {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 8px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.text-35 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 12px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-37 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.input-surface-36 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding: 0px 16px 0px 16px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 255, 255, 1);
  border: 1px solid rgba(220, 227, 237, 1);
  border-radius: 14px;
}

.login-fields-29 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 20px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.text-40 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 14px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.button-primary {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 140, 50, 1);
  border-radius: 16px;
}

.text-41 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: center;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 12px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.text-43 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 14px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.node-42 {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 255, 255, 1);
  border: 1px solid rgba(217, 223, 233, 1);
  border-radius: 16px;
}

.login-actions-38 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 18px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.text-45 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 10px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-46 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 12px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.college-login-note-44 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 16px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  background-color: rgba(234, 240, 248, 1);
  border-radius: 16px;
}

.page-body-24 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 28px;
  padding: 32px 24px 32px 24px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.scroll-viewport-23 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
}

.gesture-indicator-48 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  background-color: rgba(21, 43, 80, 1);
  border-radius: 3px;
}

.home-indicator-47 {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  padding: 0px 0px 8px 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
}

.04-login-1 {
@media (max-width: 1440px) {
  .04-login-1 {
    padding-left: 24px;
    padding-right: 24px;
  }
}

@media (max-width: 768px) {
  .04-login-1 {
    padding-left: 16px;
    padding-right: 16px;
  }
}
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 0px;
  width: 100%;
  min-height: 100vh;
  margin: 0 auto;
  max-width: 390px;
  flex-grow: 0;
  flex-shrink: 1;
  background-color: rgba(246, 248, 252, 1);
}
```

## Success Page

### HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Exported from Figma">
  <title>Exported Figma Design</title>
  <link href="https://fonts.googleapis.com/css?family=Inter&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="styles.css">
</head>
<body>
<div class="node-1">
<div class="status-bar-2">
<p class="text-3"><span class="text-rgb-21-43-80">9:41</span></p>
<div class="device-status-4">
<div class="cellular-signal-5">
<div class="group-6">
<img src="images/vector-7.svg" class="vector-7" alt="vector" />
</div>
</div>
<div class="wi-fi-8">
<div class="group-9">
<img src="images/vector-10.svg" class="vector-10" alt="vector" />
<img src="images/vector-11.svg" class="vector-11" alt="vector" />
</div>
</div>
<div class="battery-12">
<div class="group-13">
<img src="images/vector-14.svg" class="vector-14" alt="vector" />
<img src="images/vector-15.svg" class="vector-15" alt="vector" />
<img src="images/vector-16.svg" class="vector-16" alt="vector" />
</div>
</div>
</div>
</div>
<div class="app-header-17">
<div class="back-18">
<div class="back-arrow-19">
<div class="group-20">
<img src="images/vector-21.svg" class="vector-21" alt="vector" />
</div>
</div>
</div>
<p class="text-22"><span class="text-rgb-21-43-80">YOU’RE ON THE TEAM</span></p>
</div>
<div class="scroll-viewport-23">
<div class="page-body-24">
<div class="success-symbol-25">
<p class="text-26"><span class="text-rgb-21-43-80">✓</span></p>
</div>
<div class="confirmation-heading-27">
<p class="text-28"><span class="text-rgb-21-43-80">YOU’RE IN!</span></p>
<p class="text-29"><span class="text-rgb-21-43-80">Registration submitted</span></p>
<p class="text-30"><span class="text-rgb-101-113-137">You’ve taken the first step. Bring your energy,
your team spirit and your best game.</span></p>
</div>
<div class="registration-pass-31">
<p class="text-32"><span class="text-rgb-255-179-118">SPORTS DAY 2026</span></p>
<p class="text-33"><span class="text-white">Ready. Set. Compete.</span></p>
<p class="text-34"><span class="text-rgb-204-215-233">Saveetha Engineering College</span></p>
</div>
<div class="confirmation-actions-35">
<div class="button-primary">
<p class="text-37"><span class="text-rgb-21-43-80">Explore more events</span></p>
</div>
<div class="button-outline">
<p class="text-39"><span class="text-rgb-21-43-80">Back to home</span></p>
</div>
</div>
<p class="text-40"><span class="text-rgb-101-113-137">Celebrate Sports. Showcase Your Talent.</span></p>
</div>
</div>
<div class="home-indicator-41">
<div class="gesture-indicator-42"></div>
</div>
</div>

</body>
</html>
```

### CSS

```css
:root {
  --font-family-inter: 'Inter', sans-serif;
  --text-rgb-21-43-80: rgba(21, 43, 80, 1);
  --text-rgb-101-113-137: rgba(101, 113, 137, 1);
  --text-rgb-255-179-118: rgba(255, 179, 118, 1);
  --text-white: rgba(255, 255, 255, 1);
  --text-rgb-204-215-233: rgba(204, 215, 233, 1);
}

.text-rgb-21-43-80 {
  color: var(--text-rgb-21-43-80);
}

.text-rgb-101-113-137 {
  color: var(--text-rgb-101-113-137);
}

.text-rgb-255-179-118 {
  color: var(--text-rgb-255-179-118);
}

.text-white {
  color: var(--text-white);
}

.text-rgb-204-215-233 {
  color: var(--text-rgb-204-215-233);
}

/* CSS Reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
}

img {
  max-width: 100%;
  height: auto;
}

/* Prototype Links */
a.prototype-link {
  text-decoration: none;
  color: inherit;
  display: contents;
}

.text-3 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 14px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.vector-7 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.group-6 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.cellular-signal-5 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.vector-10 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.vector-11 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  fill: rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.group-9 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.wi-fi-8 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.vector-14 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.vector-15 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.vector-16 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  fill: rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.group-13 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.battery-12 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.device-status-4 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 6px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.status-bar-2 {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 0px 24px 0px 28px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
}

.vector-21 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  border: 1.7999999523162842px solid rgba(21, 43, 80, 1);
  border: none;
  outline: none;
}

.group-20 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.back-arrow-19 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.back-18 {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 10.256410256410255%;
  background-color: rgba(255, 255, 255, 1);
  border-radius: 12px;
}

.text-22 {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 11px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.app-header-17 {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  gap: 12px;
  padding: 0px 24px 0px 24px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
}

.text-26 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 44px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.success-symbol-25 {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 22.564102564102566%;
  background-color: rgba(255, 140, 50, 1);
  border-radius: 44px;
}

.text-28 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 38px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-29 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 22px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.text-30 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 13px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.confirmation-heading-27 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 10px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.text-32 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 11px;
  letter-spacing: 1px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-255-179-118);
}

.text-33 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 22px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-white);
}

.text-34 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: normal;
  font-size: 12px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-204-215-233);
}

.registration-pass-31 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 12px;
  padding: 20px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  background-color: rgba(21, 43, 80, 1);
  border-radius: 20px;
}

.text-37 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 14px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.button-primary {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 140, 50, 1);
  border-radius: 16px;
}

.text-39 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: left;
  font-family: var(--font-family-inter);
  font-weight: 700;
  font-size: 14px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-21-43-80);
}

.button-outline {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
  background-color: rgba(255, 255, 255, 1);
  border: 1px solid rgba(217, 223, 233, 1);
  border-radius: 16px;
}

.confirmation-actions-35 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 12px;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.text-40 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  text-align: center;
  font-family: var(--font-family-inter);
  font-weight: 500;
  font-size: 11px;
  line-height: 139.9999976158142%;
  text-decoration: none;
  text-transform: none;
  color: var(--text-rgb-101-113-137);
}

.page-body-24 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 28px;
  padding: 40px 24px 32px 24px;
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
}

.scroll-viewport-23 {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
}

.gesture-indicator-42 {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: auto;
  background-color: rgba(21, 43, 80, 1);
  border-radius: 3px;
}

.home-indicator-41 {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  padding: 0px 0px 8px 0px;
  flex-grow: 0;
  flex-shrink: 1;
  width: 100%;
}

.node-1 {
@media (max-width: 1440px) {
  .node-1 {
    padding-left: 24px;
    padding-right: 24px;
  }
}

@media (max-width: 768px) {
  .node-1 {
    padding-left: 16px;
    padding-right: 16px;
  }
}
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 0px;
  width: 100%;
  min-height: 100vh;
  margin: 0 auto;
  max-width: 390px;
  flex-grow: 0;
  flex-shrink: 1;
  background-color: rgba(246, 248, 252, 1);
}
```


## OUTPUT:
![alt text](<sportsregistration/screenshot/Screenshot 2026-12-08 210044.png>)
![alt text](<sportsregistration/screenshot/Screenshot 2026-12-08 210228.png>)
![alt text](<sportsregistration/screenshot/Screenshot 2026-12-08 210250.png>)
![alt text](<sportsregistration/screenshot/Screenshot 2026-12-08 210322.png>)
![alt text](<sportsregistration/screenshot/Screenshot 2026-12-08 210350.png>)

## RESULT:
The program to design, develop and deploy a web application for event registration is completed successfully.
