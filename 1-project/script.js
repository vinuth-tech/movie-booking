const movies = [
  { id: 1, title: "Dune: Part Two", genre: "Sci-Fi", year: 2024, duration: "2h 46m", rating: "8.8", price: 220, image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg", language: "English" },
  { id: 2, title: "The Batman", genre: "Action", year: 2022, duration: "2h 56m", rating: "8.1", price: 190, image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg", language: "English" },
  { id: 3, title: "La La Land", genre: "Drama", year: 2016, duration: "2h 08m", rating: "8.0", price: 180, image: "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg", language: "English" },
  { id: 4, title: "Free Guy", genre: "Comedy", year: 2021, duration: "1h 55m", rating: "7.5", price: 170, image: "https://image.tmdb.org/t/p/w500/yc2IfL701hG6v5eIt8a4T0e4ZJY.jpg", language: "English" },
  { id: 5, title: "Interstellar", genre: "Sci-Fi", year: 2014, duration: "2h 49m", rating: "8.7", price: 210, image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6M.jpg", language: "English" },
  { id: 6, title: "Joker", genre: "Drama", year: 2019, duration: "2h 02m", rating: "8.4", price: 200, image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg", language: "English" },
  { id: 7, title: "Top Gun: Maverick", genre: "Action", year: 2022, duration: "2h 10m", rating: "8.3", price: 230, image: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg", language: "English" },
  { id: 8, title: "The Grand Budapest Hotel", genre: "Comedy", year: 2014, duration: "1h 39m", rating: "8.1", price: 160, image: "https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg", language: "English" }
];

const movieGrid = document.getElementById("movieGrid");
const searchInput = document.getElementById("searchInput");
const filterRow = document.getElementById("filterRow");
const modal = document.getElementById("bookingModal");
const bookingContent = document.getElementById("bookingContent");
const toast = document.getElementById("toast");

let activeFilter = "All";
let currentMovie = null;
let selectedDate = "";
let selectedTime = "";
let selectedSeats = [];

const showtimes = ["10:30 AM", "1:45 PM", "5:15 PM", "8:30 PM"];
const bookedSeats = ["A3", "A4", "B6", "C2", "D7", "E5", "F1", "F8"];

function renderMovies() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = movies.filter(movie =>
    (activeFilter === "All" || movie.genre === activeFilter) &&
    (movie.title.toLowerCase().includes(query) || movie.genre.toLowerCase().includes(query))
  );

  if (!filtered.length) {
    movieGrid.innerHTML = '<p class="empty-state">No movies found. Try another search.</p>';
    return;
  }

  movieGrid.innerHTML = filtered.map(movie => `
    <article class="movie-card">
      <div class="movie-poster">
        <img src="${movie.image}" alt="${movie.title} poster" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=500&q=80'">
        <span class="rating">★ ${movie.rating}</span>
      </div>
      <div class="movie-info">
        <div class="movie-title-row"><h3 class="movie-title">${movie.title}</h3><span class="movie-year">${movie.year}</span></div>
        <p class="movie-details">${movie.genre} &nbsp;·&nbsp; ${movie.duration} &nbsp;·&nbsp; ${movie.language}</p>
        <div class="movie-bottom"><span class="price">₹${movie.price} <small>/ ticket</small></span><button class="book-btn" data-movie="${movie.id}">Book tickets ↗</button></div>
      </div>
    </article>`).join("");

  movieGrid.querySelectorAll("[data-movie]").forEach(button => {
    button.addEventListener("click", () => openBooking(Number(button.dataset.movie)));
  });
}

function getDates() {
  return Array.from({ length: 5 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return {
      value: date.toISOString().slice(0, 10),
      day: date.toLocaleDateString("en-IN", { weekday: "short" }),
      date: date.getDate(),
      month: date.toLocaleDateString("en-IN", { month: "short" })
    };
  });
}

function openBooking(movieId) {
  currentMovie = movies.find(movie => movie.id === movieId);
  selectedDate = getDates()[0].value;
  selectedTime = "";
  selectedSeats = [];
  renderBooking();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function renderBooking() {
  const dates = getDates();
  bookingContent.innerHTML = `
    <p class="modal-kicker">CINEBOOK EXPERIENCE</p>
    <h2 class="modal-title" id="modalTitle">Book your tickets</h2>
    <div class="booking-movie">
      <img src="${currentMovie.image}" alt="${currentMovie.title}" onerror="this.src='https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=200&q=80'">
      <div><h3>${currentMovie.title}</h3><p>${currentMovie.genre} · ${currentMovie.duration} · ${currentMovie.language}</p></div>
    </div>
    <label class="field-label">SELECT DATE</label>
    <div class="date-options">${dates.map((date, i) => `
      <button class="option-btn date-btn ${i === 0 ? "selected" : ""}" data-date="${date.value}">
        ${date.day}<b>${date.date} ${date.month}</b>
      </button>`).join("")}</div>
    <label class="field-label">SELECT SHOWTIME</label>
    <div class="time-options">${showtimes.map(time => `<button class="option-btn time-btn" data-time="${time}">${time}</button>`).join("")}</div>
    <div class="screen-label">SCREEN THIS WAY</div><div class="screen-curve"></div>
    <div class="seat-map">${Array.from({ length: 48 }, (_, i) => {
      const row = String.fromCharCode(65 + Math.floor(i / 8));
      const seat = `${row}${(i % 8) + 1}`;
      const booked = bookedSeats.includes(seat);
      return `<button class="seat ${booked ? "booked" : ""}" data-seat="${seat}" ${booked ? "disabled" : ""} aria-label="Seat ${seat}">${seat}</button>`;
    }).join("")}</div>
    <div class="seat-legend"><span><i class="legend-dot"></i> Available</span><span><i class="legend-dot sel"></i> Selected</span><span><i class="legend-dot taken"></i> Booked</span></div>
    <div class="summary-box"><div><p id="seatSummary">No seats selected</p><p id="showSummary">Choose a showtime</p></div><strong id="totalPrice">₹0</strong></div>
    <button class="primary-btn confirm-btn" id="confirmBooking" disabled>Confirm demo booking <span>↗</span></button>
    <p class="demo-warning">DEMO ONLY — No real seats are reserved and no payment will be collected.</p>
  `;

  bookingContent.querySelectorAll(".date-btn").forEach(btn => btn.addEventListener("click", () => {
    selectedDate = btn.dataset.date;
    bookingContent.querySelectorAll(".date-btn").forEach(item => item.classList.toggle("selected", item === btn));
  }));
  bookingContent.querySelectorAll(".time-btn").forEach(btn => btn.addEventListener("click", () => {
    selectedTime = btn.dataset.time;
    bookingContent.querySelectorAll(".time-btn").forEach(item => item.classList.toggle("selected", item === btn));
    updateSummary();
  }));
  bookingContent.querySelectorAll(".seat:not(.booked)").forEach(btn => btn.addEventListener("click", () => {
    const seat = btn.dataset.seat;
    if (selectedSeats.includes(seat)) selectedSeats = selectedSeats.filter(item => item !== seat);
    else if (selectedSeats.length < 8) selectedSeats.push(seat);
    else return showToast("You can select up to 8 seats.");
    btn.classList.toggle("selected", selectedSeats.includes(seat));
    updateSummary();
  }));
  document.getElementById("confirmBooking").addEventListener("click", confirmBooking);
  updateSummary();
}

function updateSummary() {
  const count = selectedSeats.length;
  document.getElementById("seatSummary").textContent = count ? `${count} seat(s): ${selectedSeats.join(", ")}` : "No seats selected";
  document.getElementById("showSummary").textContent = selectedTime || "Choose a showtime";
  document.getElementById("totalPrice").textContent = `₹${count * currentMovie.price}`;
  document.getElementById("confirmBooking").disabled = !(count > 0 && selectedTime);
}

function confirmBooking() {
  if (!selectedSeats.length || !selectedTime) return;
  const booking = {
    id: "CB" + Math.random().toString(36).slice(2, 8).toUpperCase(),
    movie: currentMovie.title,
    date: selectedDate,
    time: selectedTime,
    seats: [...selectedSeats],
    total: selectedSeats.length * currentMovie.price
  };
  const history = JSON.parse(localStorage.getItem("cinebookBookings") || "[]");
  history.unshift(booking);
  localStorage.setItem("cinebookBookings", JSON.stringify(history.slice(0, 10)));
  renderTicket(booking);
}

function renderTicket(booking) {
  const formattedDate = new Date(`${booking.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  bookingContent.innerHTML = `
    <div class="ticket-success">
      <div class="success-icon">✓</div><p class="modal-kicker">DEMO BOOKING CONFIRMED</p>
      <h2>Movie night is on!</h2><p>Your sample ticket is ready. This is not a real cinema reservation.</p>
      <div class="ticket-card">
        <div class="ticket-brand">◈ CINEBOOK</div><h3>${booking.movie}</h3><p class="ticket-sub">Pune · Demo Cinema · Screen 02</p>
        <div class="ticket-grid">
          <div><span>Date</span><b>${formattedDate}</b></div>
          <div><span>Showtime</span><b>${booking.time}</b></div>
          <div><span>Seats</span><b>${booking.seats.join(", ")}</b></div>
          <div><span>Tickets</span><b>${booking.seats.length}</b></div>
          <div><span>Total (demo)</span><b>₹${booking.total}</b></div>
          <div><span>Payment</span><b>Not required</b></div>
        </div>
        <div class="booking-id"><span>BOOKING ID</span><b>${booking.id}</b></div>
      </div>
      <button class="primary-btn confirm-btn" id="doneBtn">Done <span>✓</span></button>
    </div>`;
  document.getElementById("doneBtn").addEventListener("click", closeBooking);
}

function closeBooking() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

filterRow.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  filterRow.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("selected", chip === button));
  renderMovies();
});
searchInput.addEventListener("input", renderMovies);
document.getElementById("closeModal").addEventListener("click", closeBooking);
modal.addEventListener("click", event => { if (event.target === modal) closeBooking(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeBooking(); });
document.getElementById("locationBtn").addEventListener("click", () => showToast("Pune selected — demo location."));
renderMovies();
