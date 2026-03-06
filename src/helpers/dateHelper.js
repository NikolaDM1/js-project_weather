export function getDateInFuture(days) {

    const today = new Date();
    const futureDate = new Date();

    futureDate.setDate(today.getDate() + days);

    return futureDate.toISOString().split("T")[0];
}
export function setBackground(condition) {

    let body = document.body;

    if (condition.includes("Sunny")) {
        body.style.backgroundImage = "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9')";
    }
    else if (condition.includes("Rain")) {
        body.style.backgroundImage = "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29')";
    }
    else if (condition.includes("Light rain")) {
        body.style.backgroundImage = "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29')";
    }
    else if (condition.includes("Cloud")) {
        body.style.backgroundImage = "url('https://images.unsplash.com/photo-1499346030926-9a72daac6c63')";
    }
    else {
        body.style.backgroundImage = "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')";
    }

    body.style.backgroundSize = "cover";
    body.style.backgroundPosition = "center";
}
