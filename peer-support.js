const locations = {
    "America/Los_Angeles": [32.72, -117.16],
    "Asia/Yangon": [16.84, 96.17],
    "Asia/Singapore": [1.35, 103.82],
    "Asia/Tokyo": [35.68, 139.69],
    "Asia/Seoul": [37.56, 126.97],
    "Asia/Shanghai": [31.23, 121.47],
    "Asia/Kolkata": [22.57, 88.36],
    "Europe/London": [51.50, -0.12],
    "Australia/Sydney": [-33.86, 151.20]
};

class PeerSupport extends HTMLElement {
    static get observedAttributes() {
        return ["compact", "timezone"];
    }

    connectedCallback() {
        this.loadAvailability();
    }

    attributeChangedCallback(name) {
        if (!this.isConnected) {
            return;
        }

        if (name === "timezone") {
            this.loadAvailability();
        } else {
            this.render();
        }
    }

    async loadAvailability() {
        const request = (this.request || 0) + 1;
        this.request = request;

        this.sessions = null;
        this.textContent = "Loading availability...";

        try {
            const timezone =
                this.getAttribute("timezone") || "America/Los_Angeles";

            const [latitude, longitude] = locations[timezone];

            const url =
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m&timezone=${encodeURIComponent(timezone)}`;

            const response = await fetch("availability.json", {
                cache: "no-store"
            });

            const apiResponse = await fetch(url);

            if (!response.ok || !apiResponse.ok) {
                throw new Error("Request failed");
            }

            const sessions = await response.json();
            const data = await apiResponse.json();

            if (!data.timezone || !data.current?.time) {
                throw new Error("Invalid API response");
            }

            if (request !== this.request) {
                return;
            }

            this.sessions = sessions;
            this.timezone = data.timezone;
            this.localTime = data.current.time;

            this.render();

        } catch (error) {
            if (request !== this.request) {
                return;
            }

            this.textContent = "Unable to load availability. ";

            const button = document.createElement("button");
            button.textContent = "Try Again";

            button.addEventListener("click", () => {
                this.loadAvailability();
            });

            this.appendChild(button);
        }
    }

    convertTime(day, time) {
        const days = [
            "Sunday", "Monday", "Tuesday",
            "Wednesday", "Thursday", "Friday", "Saturday"
        ];

        const today = new Date();

        const pacificDate = new Intl.DateTimeFormat("en-CA", {
            timeZone: "America/Los_Angeles",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).formatToParts(today);

        const year = Number(
            pacificDate.find(p => p.type === "year").value
        );

        const month = Number(
            pacificDate.find(p => p.type === "month").value
        );

        const date = Number(
            pacificDate.find(p => p.type === "day").value
        );

        const sessionDate = new Date(
            Date.UTC(year, month - 1, date)
        );

        const difference =
            (days.indexOf(day) - sessionDate.getUTCDay() + 7) % 7;

        sessionDate.setUTCDate(
            sessionDate.getUTCDate() + difference
        );

        const [clock, period] = time.split(" ");
        let [hour, minute] = clock.split(":").map(Number);

        hour = hour % 12;

        if (period === "PM") {
            hour += 12;
        }

        sessionDate.setUTCHours(hour, minute, 0, 0);

        const offset = new Intl.DateTimeFormat("en-US", {
            timeZone: "America/Los_Angeles",
            timeZoneName: "longOffset"
        }).formatToParts(sessionDate)
          .find(p => p.type === "timeZoneName").value;

        const offsetHours = Number(offset.slice(3, 6));

        sessionDate.setUTCHours(
            sessionDate.getUTCHours() - offsetHours
        );

        return new Intl.DateTimeFormat("en-US", {
            timeZone: this.timezone,
            weekday: "long",
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        }).format(sessionDate);
    }

    render() {
        if (!this.sessions) {
            return;
        }

        this.textContent = "";

        const zone = document.createElement("p");
        zone.textContent = "Showing times in: " + this.timezone;
        this.appendChild(zone);

        const updated = document.createElement("p");
        updated.textContent =
            "Latest API timestamp: " +
            this.localTime.replace("T", " ");

        this.appendChild(updated);

        for (const session of this.sessions) {
            const article = document.createElement("article");
            const heading = document.createElement("h3");
            const time = document.createElement("p");

            heading.textContent = this.convertTime(
                                session.day, session.start
                                    ).split(",")[0];

            const start = this.convertTime(
                session.day, session.start
            );

            const end = this.convertTime(
                session.day, session.end
            );

            time.textContent = start + " — " + end;

            article.appendChild(heading);
            article.appendChild(time);

            if (!this.hasAttribute("compact")) {
                const status = document.createElement("p");

                status.textContent = session.available
                    ? "Available"
                    : "Unavailable";

                article.appendChild(status);

                const location = document.createElement("p");
                location.textContent = "Location: Online via Zoom";

                const link = document.createElement("a");
                link.textContent = "Join Zoom Meeting (Demo)";
                link.href = "https://example.com/zoom-meeting";

                article.appendChild(location);
                article.appendChild(link);      
            }

            this.appendChild(article);
        }
    }
}

const component = document.querySelector("peer-support");
const toggle = document.getElementById("toggle-availability");
const country = document.getElementById("country");

toggle.hidden = false;

if (localStorage.getItem("peer-compact") === "true") {
    component.setAttribute("compact", "");
}

toggle.addEventListener("click", () => {
    component.toggleAttribute("compact");

    localStorage.setItem(
        "peer-compact",
        component.hasAttribute("compact")
    );
});

const savedCountry = localStorage.getItem("peer-country");

if (savedCountry && locations[savedCountry]) {
    country.value = savedCountry;
}

component.setAttribute("timezone", country.value);

country.addEventListener("change", () => {
    component.setAttribute("timezone", country.value);

    localStorage.setItem("peer-country", country.value);
});

customElements.define("peer-support", PeerSupport);