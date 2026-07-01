// let lastClickTime = 0;

// // Detect device type and OS
// function detectDevice() {
//     const ua = navigator.userAgent;
//     const device = /mobile|android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(ua.toLowerCase()) ? "mobile" : "desktop";

//     let os = "unknown";
//     if (ua.indexOf("Win") > -1) os = "Windows";
//     else if (ua.indexOf("Mac") > -1) os = "MacOS";
//     else if (ua.indexOf("Linux") > -1) os = "Linux";
//     else if (ua.indexOf("Android") > -1) os = "Android";
//     else if (ua.indexOf("iPhone") > -1 || ua.indexOf("iPad") > -1) os = "iOS";

//     return { device, os, userAgent: ua };
// }

// async function getUserIP() {
//     try {
//         const response = await Promise.race([
//             fetch("https://api.ipify.org?format=json"),
//             new Promise((_, reject) =>
//                 setTimeout(() => reject(new Error('IP fetch timeout')), 2000)
//             )
//         ]);
//         const data = await response.json();
//         return data.ip;
//     } catch (e) {
//         console.warn("⚠️ Failed to fetch IP:", e.message);
//         return "unknown";
//     }
// }

// export function initTracking() {
//     console.log("🔍 Tracking initialized");

//     // Check if backend is reachable
//     // fetch("/api/health")
//     fetch("http://localhost:5000/api/health")
//         .then(res => {
//             if (res.ok) {
//                 console.log("✅ Backend server is reachable");
//             } else {
//                 console.warn("⚠️ Backend server returned error status:", res.status);
//             }
//         })
//         .catch(err => {
//             console.error("❌ Cannot reach backend server:", err.message);
//             console.error("⚠️ Make sure backend is running: node backend/server.js");
//         });

//     if (!localStorage.getItem("session_id")) {
//         localStorage.setItem(
//             "session_id",
//             "sess_" + Date.now() + "_" + Math.random().toString(36).substring(2, 11)
//         );
//         console.log("📝 Session ID created:", localStorage.getItem("session_id"));
//     } else {
//         console.log("📝 Existing session ID:", localStorage.getItem("session_id"));
//     }

//     document.querySelectorAll("form").forEach(form => {
//         if (!form.querySelector("[name=session_id]")) {
//             const input = document.createElement("input");
//             input.type = "hidden";
//             input.name = "session_id";
//             input.value = localStorage.getItem("session_id");
//             form.appendChild(input);
//         }
//     });

//     assignLogs();

//     new MutationObserver(assignLogs).observe(document.body, {
//         childList: true,
//         subtree: true
//     });

//     initClickTracking();
// }

// // Assign labels
// function assignLogs() {
//     // Track a wider range of interactive elements
//     const selectorsToTrack = "a, button, input[type=submit], input[type=button], [role=button], .nav-link, .nav-item, .btn, [onclick], span[class*='btn'], span[class*='link']";

//     document.querySelectorAll(selectorsToTrack).forEach(el => {
//         if (!el.dataset.log) {
//             el.dataset.log =
//                 (el.innerText && el.innerText.trim()) ||
//                 el.value ||
//                 el.title ||
//                 el.getAttribute('aria-label') ||
//                 el.getAttribute('placeholder') ||
//                 el.id ||
//                 el.className ||
//                 el.tagName;
//         }
//     });
// }

// // Detect current page section/header
// function getCurrentSection() {
//      const sectionIds = ['Home', 'Amenities', 'aboutDeveloper', 'ContactUs', 'footer', 'highlights','location',''];

//     for (let sectionId of sectionIds) {
//         const element = document.getElementById(sectionId);
//         if (element) {
//             const rect = element.getBoundingClientRect();
//             // Check if section is in viewport (with some offset for header)
//             if (rect.top < window.innerHeight * 0.5 && rect.bottom > window.innerHeight * 0.5) {
//                 return sectionId;
//             }
//         }
//     }

//     // Fallback: check which section is closest to top of viewport
//     let closestSection = 'Home';
//     let closestDistance = Infinity;

//     for (let sectionId of sectionIds) {
//         const element = document.getElementById(sectionId);
//         if (element) {
//             const rect = element.getBoundingClientRect();
//             const distance = Math.abs(rect.top);
//             if (distance < closestDistance) {
//                 closestDistance = distance;
//                 closestSection = sectionId;
//             }
//         }
//     }

//     return closestSection;
// }

// // Click tracking
// function initClickTracking() {
//     const params = new URLSearchParams(window.location.search);
//     const campaignsource = params.get("utm_source") || "direct";
//     const campaignsubsource = params.get("utm_sub_source") || "none";
//     const { device, os, userAgent } = detectDevice();

//     document.addEventListener("click", function (e) {
//         console.log("🔍 Full Click Event Detected on:", e.target.tagName, e.target.className);

//         // Track all interactive elements: buttons, links, inputs, spans with role="button", etc.
//         let target = e.target;

//         // For SVG/path elements, get the parent button
//         if (target.tagName === 'SVG' || target.tagName === 'circle' || target.tagName === 'rect' || target.tagName === 'path') {
//             target = target.closest('button') || target;
//             console.log("📍 SVG click, moved to:", target.tagName);
//         }

//         // Check if clicked element or any parent is interactive
//         const interactiveSelectors = "a,button,input[type=submit],input[type=button],[role=button],span.nav-link,.nav-item,.nav-link,[data-clickable],form";
//         let clickableElement = target.closest(interactiveSelectors);

//         // If no specific selector matched, try to find any element with onclick or similar
//         if (!clickableElement && (target.onclick || target.parentElement?.onclick)) {
//             clickableElement = target;
//             console.log("📍 Found clickable via onclick handler");
//         }

//         // Log why we're skipping
//         if (!clickableElement) {
//             console.log("⏭️ Skipping - not a clickable element:", target.tagName, target.className);
//             return;
//         }

//         console.log("✅ Clickable element found:", clickableElement.tagName, clickableElement.className);

//         // Debounce rapid clicks (reduced to 100ms for menu clicks)
//         const now = Date.now();
//         if (now - lastClickTime < 100) {
//             console.log("⏭️ Skipping - debounce active (clicked within 100ms)");
//             return;
//         }
//         lastClickTime = now;

//         // Better element name detection
//         let elementName =
//             clickableElement.dataset.log ||
//             (clickableElement.innerText && clickableElement.innerText.trim()) ||
//             clickableElement.value ||
//             clickableElement.title ||
//             clickableElement.getAttribute('aria-label') ||
//             clickableElement.getAttribute('placeholder') ||
//             clickableElement.id ||
//             clickableElement.getAttribute('data-name');

//         // For buttons/spans without text, use generic names
//         if (!elementName) {
//             if (clickableElement.className.includes('nav-link')) {
//                 elementName = "Menu Item";
//             } else if (clickableElement.tagName === 'SPAN' && clickableElement.parentElement?.className.includes('nav-item')) {
//                 elementName = clickableElement.innerText || "Navigation Item";
//             } else if (clickableElement.tagName === 'BUTTON') {
//                 elementName = clickableElement.getAttribute('name') || "Button";
//             } else {
//                 elementName = clickableElement.className || clickableElement.tagName;
//             }
//         }

//         console.log("📝 Element name resolved to:", elementName);

//         // Get current section header
//         const currentSection = getCurrentSection();
//         console.log("📄 Current Section:", currentSection);

//         const logData = {
//             event_type: "click",
//             element_name: elementName || "Unknown",
//             tag: clickableElement.tagName,
//             element_id: clickableElement.id || "",
//             class: clickableElement.className || "",
//             href: clickableElement.href || "",
//             page: location.pathname,
//             header: currentSection,
//             ip: "pending",
//             user_agent: userAgent,
//             session_id: localStorage.getItem("session_id"),
//             os: os,
//             device: device,
//             x: e.clientX,
//             y: e.clientY,
//             viewport_w: window.innerWidth,
//             viewport_h: window.innerHeight,
//             campaignsource,
//             campaignsubsource
//         };

//         console.log("🖱️ Click detected:", logData);
//         console.log("📊 Data types:", {
//             element_name: typeof logData.element_name,
//             session_id: typeof logData.session_id,
//             x: typeof logData.x,
//             y: typeof logData.y
//         });

//         // Function to send click log
//         const sendClickLog = (data) => {
//             const jsonBody = JSON.stringify(data);
//             console.log("📤 Sending click log to backend");
//             console.log("📦 JSON Payload size:", jsonBody.length, "bytes");
//             console.log("📦 Payload:", jsonBody);

//             fetch("/api/clicklog", {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                     "Accept": "application/json"
//                 },
//                 body: jsonBody,
//                 keepalive: true
//             })
//                 .then(res => {
//                     console.log("📥 Backend response status:", res.status, res.statusText);
//                     console.log("📥 Response headers:", {
//                         contentType: res.headers.get("content-type")
//                     });

//                     if (res.ok) {
//                         return res.json().then(responseData => {
//                             console.log("✅ Click logged successfully");
//                             console.log("📌 LogID:", responseData.logId);
//                             console.log("📌 Response:", responseData);
//                         });
//                     } else {
//                         return res.text().then(text => {
//                             console.warn("⚠️ Click log response status:", res.status);
//                             console.warn("⚠️ Response text:", text);
//                             try {
//                                 const errorData = JSON.parse(text);
//                                 console.warn("⚠️ Error message:", errorData.message);
//                             } catch (e) {
//                                 console.warn("⚠️ Could not parse error response");
//                             }
//                         });
//                     }
//                 })
//                 .catch(err => {
//                     console.error("❌ Click tracking network error:", err.message);
//                     console.error("❌ Error type:", err.name);
//                     console.error("❌ Full error:", err);
//                 });
//         };

//         // Send immediately
//         sendClickLog(logData);

//         // Try to update IP in background (non-blocking)
//         getUserIP().then(ip => {
//             if (ip !== "unknown") {
//                 logData.ip = ip;
//                 console.log("ℹ️ IP updated to:", ip);
//             }
//         }).catch(err => {
//             console.warn("⚠️ IP update failed:", err.message);
//         });
//     });
// }

export function initTracking() {

  console.log("🚀 Tracking Initialized");

  const API_URL =
    "http://localhost/Rustomjeebellevuereact-samiksha/my-react-app/admin/db_controller/datalog.php";

  // SESSION CREATE
  if (!localStorage.session_id) {
    localStorage.session_id =
      "sess_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);

    console.log("🆕 New Session Created:", localStorage.session_id);
  } else {
    console.log("🔁 Existing Session:", localStorage.session_id);
  }

  // ADD SESSION IN FORMS
  document.querySelectorAll("form").forEach((form) => {
    if (!form.querySelector("[name=session_id]")) {
      let input = document.createElement("input");
      input.type = "hidden";
      input.name = "session_id";
      input.value = localStorage.session_id;
      form.appendChild(input);
    }
  });

  // ASSIGN LABELS
  function assignLogs() {

    document
      .querySelectorAll("a, button, input[type=submit], input[type=button]")
      .forEach((el) => {

        if (!el.dataset.log) {

          let label =
            el.innerText?.trim() ||
            el.value ||
            el.title ||
            el.id ||
            el.className ||
            el.tagName;

          el.dataset.log = label;
        }

      });
  }

  assignLogs();

  const observer = new MutationObserver(assignLogs);
  observer.observe(document.body, { childList: true, subtree: true });

  // UTM PARAMS
  const params = new URLSearchParams(window.location.search);

  const campaignsource = params.get("utm_source") || "direct";
  const campaignsubsource = params.get("utm_sub_source") || "none";

  let lastClickTime = 0;

  // CLICK TRACKING
  document.addEventListener("click", function (e) {

    const el = e.target.closest(
      "a, button, input[type=submit], input[type=button]"
    );

    if (!el) return;

    if (Date.now() - lastClickTime < 300) return;
    lastClickTime = Date.now();

    console.log("🖱 Click detected");

    const logData = {
      event: "click",
      label:
        el.dataset.log ||
        el.innerText ||
        el.value ||
        el.id ||
        el.className ||
        el.tagName,

      tag: el.tagName,
      id: el.id || "",
      class: el.className || "",
      href: el.getAttribute("href") || "",
      page: location.pathname,
      session_id: localStorage.session_id,
      campaignsource,
      campaignsubsource,
      user_agent: navigator.userAgent
    };

    console.log("📤 Sending log data:", logData);

    // SEND DATA
    const success = navigator.sendBeacon(API_URL, JSON.stringify(logData));

    if (success) {
      console.log("✅ Beacon request sent successfully");
    } else {
      console.log("❌ Beacon failed");
    }

  });

}