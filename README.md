# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# AI-Powered Moroccan Souk E-Commerce Agent

![Project Banner](./assets/banner.png)

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture & Workflow](#architecture--workflow)
- [Getting Started](#getting-started)
- [n8n Workflows](#n8n-workflows)
- [Google Sheets Setup](#google-sheets-setup)
- [Deployment](#deployment)
- [Project Structure](#project-structure)
- [Performance & Evaluation](#performance--evaluation)
- [Contributors](#contributors)

---

## Overview
This project implements a **fully automated AI sales agent** for a Moroccan e-commerce platform, bringing the soul of the traditional souk to the digital world. The AI agent can **negotiate prices, process orders, and communicate in French, English, and Arabic**, mimicking the best human salespeople while operating 24/7.  

The platform leverages **React.js**, **n8n automation workflows**, **Google Sheets as a lightweight database**, and the **Gemini API** for conversational AI.

---

## Features
- **AI Conversational Agent:** Handles natural conversation, negotiation, and product recommendations in French, English, and Arabic.
- **Product Catalogue:** Real-time product availability and filtering powered by Google Sheets.
- **Smart Negotiation Engine:** Automatically applies rules, discounts, and counter-offers while respecting margins.
- **Order Management:** From shopping cart to order confirmation, fully automated with notifications.
- **Multilingual Support:** Automatic language detection and seamless switching.
- **Notifications:** Automatic email confirmations, invoices, and shipment updates.
- **Responsive & Modern UI:** Clean design with a beige theme, smooth animations via Framer Motion.

---

## Technology Stack
| Layer | Technology |
|-------|------------|
| Frontend | React.js + Tailwind CSS |
| AI | Gemini API (Free) |
| Automation | n8n workflows (Webhook-based orchestration) |
| Database | Google Sheets (Products, Orders, Customers) |
| Notifications | Gmail / SMTP (via n8n) |
| Animations | Framer Motion |

---

## Architecture & Workflow
