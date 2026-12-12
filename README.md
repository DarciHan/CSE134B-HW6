# CSE134B-HW6

## Project Overview

This is my personal portfolio website built using Eleventy.
It introduces my background, education, interests, and
experiences as an international student.

For HW6, I integrated my existing portfolio into a static site generator and added the following features:

**Shared Layout**: The **Home, Education, and Interests** pages share the same navigation, footer, and styling.

**Generated Collection**: The **Stories page** displays a collection of stories generated from _data/stories.json. Each story has its own detail page generated using story.njk.

**Web Component and API**: The **Peer Support page** contains a Web Component that uses the **Open-Meteo API** to help international students view my support hours in their own time zones.

## Deployed Website

https://cse134b-hw6-pr2c.netlify.app/


## Build and Preview Instructions

Static Site Generator: Eleventy

Node.js version tested: v24.15.0

Install dependencies: npm ci

Build command: npx eleventy

Output folder: _site

Preview command: npx eleventy --serve

Local URL: http://localhost:8080/

Hosting: Netlify

## Rebuild Checks for Part1 and Part2

Part 1 Shared Layout

I used _includes/layout.njk, _includes/header.njk, and _includes/footer.njk to share the layout across my pages.

I changed the shared footer and rebuilt the website to confirm that the changes appeared across multiple pages.

Pages:
https://cse134b-hw6-pr2c.netlify.app/


https://cse134b-hw6-pr2c.netlify.app/education.html


https://cse134b-hw6-pr2c.netlify.app/interests.html



Part 2 Collection

My story collection uses _data/stories.json as its content source and story.njk as its shared detail page template.

I added a third story about knitting to the JSON file and rebuilt the website. The new story appeared on the index and had its own detail page without creating a separate HTML file.

Collection:
https://cse134b-hw6-pr2c.netlify.app/stories.html



New detail page:
https://cse134b-hw6-pr2c.netlify.app/story-knitting.html


## Portfolio Walkthrough

#Question 1:

My website is a personal portfolio for people who want to learn about my background, education, interests, and experiences as an international student. One task an international student might want to accomplish is finding a suitable time to attend my peer support sessions.

Starting from my homepage (https://cse134b-hw6-pr2c.netlify.app/), visitors can click on Peer Support in the navigation bar. They can select their country or time zone from the dropdown menu to view the support hours in their local time. They can also toggle between the compact and detailed views.

I placed the Web Component on the Peer Support page because it is directly related to the purpose of that page. It helps international students avoid having to manually calculate time differences.

The files responsible for this feature are:

_includes/layout.njk - Shared page layout.

_includes/header.njk - Shared navigation.

_includes/footer.njk - Shared footer.

peer-support.html - Peer Support page content and controls.

peer-support.js - Web Component 

_data/availability.json -  session schedule.

style.css - Shared styling.

Eleventy generates the HTML pages using the shared layout and content. In the browser, the Web Component fetches the schedule and live time zone information from the Open-Meteo API, converts the support hours, and updates the displayed information without reloading the page. It also uses localStorage to remember the visitor's preferences.

#Question 2:

The Web Component uses the API to fetch the hours for different time zones.
When the request succeeds, visitors can see my support hours in their selected time zone.

When the request is blocked, an error message appears with a Try Again button. After restoring the connection, visitors can click the button to load the information again without refreshing the page. This is handled in peer-support.js.

When JavaScript is disabled, visitors can still read about my peer support sessions, see my regular support hours in Pacific Time, and navigate to other pages. I added a noscript section in peer-support.html so that visitors can still access important information without JavaScript.

#Question 3C (Progressive Enhancement):

Progressive enhancement means starting with a basic website that works and adding more features when the browser supports them. Graceful degradation means starting with a fully featured website and making sure it remains usable when certain features are unavailable.

My website demonstrates progressive enhancement because visitors can read the content and navigate between pages without JavaScript and make their visit to the page worthwhile by at least getting all the content/information they need just in a less interactive way.

For example, on my Peer Support page, visitors can still view my regular support hours without JavaScript. When JavaScript is enabled, they can convert the support hours to their local time zone, toggle between views, and save their preferences.

This is handled in peer-support.html and peer-support.js.

#Question 4A (API frequently unaviable)

If the API was frequently unaviable, I would make sure visitors could still see my regular support hours instead of only seeing an error message.

I would modify peer-support.js to save the last successful API on localStorage. If a request fails, the component could display the previously saved information with a message explaining that it may be outdated. If there is no saved information, it would display the regular support hours in Pacific Time.

The benefit is that visitors can still access useful information when the API is unavailable. However,the saved information may not be up to date.

I would test this by loading the component, disconnecting from the internet, and checking whether the saved information appears. I would then restore the connection and check whether the information updates correctly.

Question 5: AI code Review

![AI Code Review](ai-review.png)

The AI pointed out that my code is easy to maintain because I use one template, story.njk, to generate multiple story pages. New stories can be added to _data/ without creating separate HTML files.

The AI recommended changing the heading from {{ story.title }} to {{ title }} in story.njk. This would allow the heading and the document title to use the same computed title.

I would adopt this suggestion because it would help keep the titles consistent if I changed the title logic in the future. However, it might make it less obvious where the title comes from.

Before keeping the change, I would rebuild the website and check that the headings and browser tab titles match on all three story pages.
