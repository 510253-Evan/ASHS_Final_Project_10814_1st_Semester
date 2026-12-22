const destinations = {
  台北: {
    aliases: ["台北", "台北市", "taipei"],
    center: { lat: 25.0478, lng: 121.517 },
  },
  台中: {
    aliases: ["台中", "台中市", "taichung"],
    center: { lat: 24.1477, lng: 120.6736 },
  },
  台南: {
    aliases: ["台南", "台南市", "tainan"],
    center: { lat: 22.9999, lng: 120.2269 },
  },
  高雄: {
    aliases: ["高雄", "高雄市", "kaohsiung"],
    center: { lat: 22.6273, lng: 120.3014 },
  },
};

const hotels = [
  {
    id: "harbor-house",
    name: "泊寓・城市旅店",
    city: "台北",
    district: "中正區",
    address: "台北車站・中正區",
    lat: 25.0474,
    lng: 121.5147,
    price: 2680,
    rating: 9.1,
    reviews: 1284,
    stars: 4,
    scene: "city",
    amenities: ["免費 Wi-Fi", "近車站", "早餐"],
    badge: "旅人最愛",
  },
  {
    id: "green-door",
    name: "青門小居",
    city: "台北",
    district: "萬華區",
    address: "西門町・步行 5 分鐘",
    lat: 25.0421,
    lng: 121.5062,
    price: 1980,
    rating: 8.7,
    reviews: 936,
    stars: 3,
    scene: "coast",
    amenities: ["免費 Wi-Fi", "近捷運", "24 小時櫃台"],
    badge: "超值住宿",
  },
  {
    id: "mori-hotel",
    name: "森之光精品旅館",
    city: "台北",
    district: "大安區",
    address: "大安區・近捷運站",
    lat: 25.0338,
    lng: 121.5431,
    price: 3420,
    rating: 9.3,
    reviews: 672,
    stars: 4,
    scene: "garden",
    amenities: ["免費 Wi-Fi", "健身房", "早餐"],
    badge: "高評分住宿",
  },
  {
    id: "skyline-inn",
    name: "天際線・信義館",
    city: "台北",
    district: "信義區",
    address: "信義區・近 101",
    lat: 25.033,
    lng: 121.5645,
    price: 5280,
    rating: 9.4,
    reviews: 1108,
    stars: 5,
    scene: "city",
    amenities: ["免費 Wi-Fi", "泳池", "城市景觀"],
    badge: "人氣精選",
  },
  {
    id: "riverlight",
    name: "河岸日光旅店",
    city: "台北",
    district: "大同區",
    address: "大稻埕・河岸散步區",
    lat: 25.057,
    lng: 121.5095,
    price: 2380,
    rating: 8.9,
    reviews: 584,
    stars: 3,
    scene: "coast",
    amenities: ["免費 Wi-Fi", "河景", "咖啡廳"],
    badge: "設計旅店",
  },
  {
    id: "taichung-nest",
    name: "日常・草悟道旅宿",
    city: "台中",
    district: "西區",
    address: "草悟道・西區",
    lat: 24.1512,
    lng: 120.6634,
    price: 2180,
    rating: 9.2,
    reviews: 763,
    stars: 4,
    scene: "garden",
    amenities: ["免費 Wi-Fi", "近公園", "早餐"],
    badge: "旅人最愛",
  },
  {
    id: "taichung-central",
    name: "綠川漫步旅店",
    city: "台中",
    district: "中區",
    address: "台中車站・中區",
    lat: 24.1397,
    lng: 120.6842,
    price: 1680,
    rating: 8.5,
    reviews: 497,
    stars: 3,
    scene: "city",
    amenities: ["免費 Wi-Fi", "近車站", "自助入住"],
    badge: "超值住宿",
  },
  {
    id: "taichung-view",
    name: "暮光・市政館",
    city: "台中",
    district: "西屯區",
    address: "台中歌劇院・西屯區",
    lat: 24.1638,
    lng: 120.6408,
    price: 3860,
    rating: 9.3,
    reviews: 802,
    stars: 5,
    scene: "city",
    amenities: ["免費 Wi-Fi", "泳池", "城市景觀"],
    badge: "人氣精選",
  },
  {
    id: "tainan-oldtown",
    name: "巷弄・老城旅宿",
    city: "台南",
    district: "中西區",
    address: "赤崁樓・中西區",
    lat: 22.9971,
    lng: 120.202,
    price: 2280,
    rating: 9.4,
    reviews: 941,
    stars: 4,
    scene: "garden",
    amenities: ["免費 Wi-Fi", "老屋改建", "早餐"],
    badge: "高評分住宿",
  },
  {
    id: "tainan-lane",
    name: "南埕・慢慢住",
    city: "台南",
    district: "中西區",
    address: "國華街・中西區",
    lat: 22.9917,
    lng: 120.1975,
    price: 1780,
    rating: 8.8,
    reviews: 518,
    stars: 3,
    scene: "coast",
    amenities: ["免費 Wi-Fi", "近美食區", "咖啡廳"],
    badge: "超值住宿",
  },
  {
    id: "tainan-garden",
    name: "安平・海風寓所",
    city: "台南",
    district: "安平區",
    address: "安平老街・安平區",
    lat: 23.0008,
    lng: 120.1637,
    price: 3280,
    rating: 9.1,
    reviews: 632,
    stars: 4,
    scene: "coast",
    amenities: ["免費 Wi-Fi", "近海邊", "早餐"],
    badge: "設計旅店",
  },
  {
    id: "kaohsiung-port",
    name: "港灣日和旅店",
    city: "高雄",
    district: "鹽埕區",
    address: "駁二藝術特區・鹽埕區",
    lat: 22.6212,
    lng: 120.2818,
    price: 2180,
    rating: 9.2,
    reviews: 876,
    stars: 4,
    scene: "coast",
    amenities: ["免費 Wi-Fi", "近輕軌", "港景"],
    badge: "旅人最愛",
  },
  {
    id: "kaohsiung-formosa",
    name: "中央公園・漫旅",
    city: "高雄",
    district: "新興區",
    address: "美麗島站・新興區",
    lat: 22.6316,
    lng: 120.3022,
    price: 1880,
    rating: 8.9,
    reviews: 714,
    stars: 3,
    scene: "city",
    amenities: ["免費 Wi-Fi", "近捷運", "自助入住"],
    badge: "超值住宿",
  },
  {
    id: "kaohsiung-sky",
    name: "日光・愛河灣酒店",
    city: "高雄",
    district: "前金區",
    address: "愛河・前金區",
    lat: 22.6255,
    lng: 120.2916,
    price: 3980,
    rating: 9.3,
    reviews: 1032,
    stars: 5,
    scene: "city",
    amenities: ["免費 Wi-Fi", "泳池", "河景"],
    badge: "人氣精選",
  },
];

const form = document.querySelector("#search-form");
const destinationInput = document.querySelector("#destination");
const checkInInput = document.querySelector("#check-in");
const checkOutInput = document.querySelector("#check-out");
const guestsInput = document.querySelector("#guests");
const headingDestination = document.querySelector("#heading-destination");
const resultsMeta = document.querySelector("#results-meta");
const hotelList = document.querySelector("#hotel-list");
const sortInput = document.querySelector("#sort-by");
const maxPriceInput = document.querySelector("#max-price");
const minRatingInput = document.querySelector("#min-rating");
const minStarsInput = document.querySelector("#min-stars");
const clearFiltersButton = document.querySelector("#clear-filters");
const mapMarkers = document.querySelector("#map-markers");
const mapCenterLabel = document.querySelector("#map-center-label");

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
const dayAfterTomorrow = new Date(today);
dayAfterTomorrow.setDate(today.getDate() + 2);

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

checkInInput.value = toDateInputValue(tomorrow);
checkOutInput.value = toDateInputValue(dayAfterTomorrow);
checkInInput.min = toDateInputValue(today);
checkOutInput.min = toDateInputValue(dayAfterTomorrow);

let selectedHotelId = null;
let activeSearch = {
  destination: "台北",
  label: "台北",
  city: "台北",
  center: destinations.台北.center,
  nights: 1,
  guests: 2,
};

function formatPrice(price) {
  return new Intl.NumberFormat("zh-TW").format(price);
}

function getNights(checkIn, checkOut) {
  const [inYear, inMonth, inDay] = checkIn.split("-").map(Number);
  const [outYear, outMonth, outDay] = checkOut.split("-").map(Number);
  const start = Date.UTC(inYear, inMonth - 1, inDay);
  const end = Date.UTC(outYear, outMonth - 1, outDay);
  return Math.round((end - start) / 86_400_000);
}

function distanceInKm(pointA, pointB) {
  const radians = (degrees) => (degrees * Math.PI) / 180;
  const latitudeDifference = radians(pointB.lat - pointA.lat);
  const longitudeDifference = radians(pointB.lng - pointA.lng);
  const haversine =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(radians(pointA.lat)) *
      Math.cos(radians(pointB.lat)) *
      Math.sin(longitudeDifference / 2) ** 2;

  return 6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

function matchDestination(query) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) return null;

  const cityEntry = Object.entries(destinations).find(([, destination]) =>
    destination.aliases.some((alias) =>
      normalizedQuery.includes(alias.toLocaleLowerCase()),
    ),
  );

  if (cityEntry) {
    const [city, destination] = cityEntry;
    const landmarks = {
      台北: [
        { term: "西門町", lat: 25.0421, lng: 121.5062 },
        { term: "台北車站", lat: 25.0474, lng: 121.5147 },
        { term: "信義", lat: 25.033, lng: 121.5645 },
      ],
    };
    const landmark = (landmarks[city] || []).find(({ term }) =>
      normalizedQuery.includes(term.toLocaleLowerCase()),
    );

    return {
      city,
      center: landmark || destination.center,
      label: query.trim(),
    };
  }

  const matchingHotels = hotels.filter((hotel) =>
    `${hotel.city} ${hotel.district} ${hotel.address} ${hotel.name}`
      .toLocaleLowerCase()
      .includes(normalizedQuery),
  );

  if (matchingHotels.length === 0) return null;

  const city = matchingHotels[0].city;
  const center = matchingHotels.reduce(
    (total, hotel) => ({
      lat: total.lat + hotel.lat / matchingHotels.length,
      lng: total.lng + hotel.lng / matchingHotels.length,
    }),
    { lat: 0, lng: 0 },
  );
  return {
    city,
    center,
    label: query.trim(),
  };
}

function makeHotelCard(hotel) {
  const distance = distanceInKm(activeSearch.center, hotel);
  const totalPrice = hotel.price * activeSearch.nights;
  const card = document.createElement("article");
  card.className = `hotel-card${selectedHotelId === hotel.id ? " selected" : ""}`;
  card.dataset.hotelId = hotel.id;

  const photo = document.createElement("div");
  photo.className = "hotel-photo";
  photo.dataset.scene = hotel.scene;
  const photoTag = document.createElement("span");
  photoTag.className = "photo-tag";
  photoTag.textContent = hotel.badge;
  photo.append(photoTag);

  const content = document.createElement("div");
  content.className = "hotel-content";

  const top = document.createElement("div");
  top.className = "hotel-top";
  const nameBlock = document.createElement("div");
  const name = document.createElement("h3");
  name.className = "hotel-name";
  name.textContent = hotel.name;
  const stars = document.createElement("div");
  stars.className = "hotel-stars";
  stars.setAttribute("aria-label", `${hotel.stars} 星級`);
  stars.textContent = "★".repeat(hotel.stars);
  nameBlock.append(name, stars);

  const rating = document.createElement("span");
  rating.className = "rating";
  rating.setAttribute("aria-label", `評分 ${hotel.rating} 分`);
  rating.textContent = hotel.rating.toFixed(1);
  top.append(nameBlock, rating);

  const location = document.createElement("p");
  location.className = "hotel-location";
  const locationIcon = document.createElement("span");
  locationIcon.setAttribute("aria-hidden", "true");
  locationIcon.textContent = "⌖";
  location.append(locationIcon, document.createTextNode(hotel.address));

  const amenities = document.createElement("div");
  amenities.className = "hotel-amenities";
  hotel.amenities.forEach((amenity) => {
    const tag = document.createElement("span");
    tag.className = "amenity";
    tag.textContent = amenity;
    amenities.append(tag);
  });

  const bottom = document.createElement("div");
  bottom.className = "hotel-bottom";
  const distanceLabel = document.createElement("span");
  distanceLabel.className = "distance-label";
  distanceLabel.textContent = `距離約 ${distance.toFixed(1)} 公里`;

  const price = document.createElement("span");
  price.className = "price";
  price.textContent = `NT$${formatPrice(totalPrice)}`;
  const priceCaption = document.createElement("small");
  priceCaption.textContent = ` / ${activeSearch.nights} 晚`;
  price.append(priceCaption);
  bottom.append(distanceLabel, price);

  content.append(top, location, amenities, bottom);
  card.append(photo, content);
  card.addEventListener("click", () => {
    selectedHotelId = selectedHotelId === hotel.id ? null : hotel.id;
    renderResults();
  });
  return card;
}

function getVisibleHotels() {
  const maxPrice = Number(maxPriceInput.value);
  const minRating = Number(minRatingInput.value);
  const minStars = Number(minStarsInput.value);

  const matchingHotels = hotels
    .filter((hotel) => hotel.city === activeSearch.city)
    .map((hotel) => ({
      ...hotel,
      distance: distanceInKm(activeSearch.center, hotel),
    }))
    .filter((hotel) => !maxPrice || hotel.price <= maxPrice)
    .filter((hotel) => hotel.rating >= minRating)
    .filter((hotel) => hotel.stars >= minStars);

  const sorters = {
    recommended: (a, b) => b.rating - a.rating || a.price - b.price,
    "price-asc": (a, b) => a.price - b.price,
    "rating-desc": (a, b) => b.rating - a.rating,
    "distance-asc": (a, b) => a.distance - b.distance,
  };

  return matchingHotels.sort(sorters[sortInput.value]);
}

function renderMap(visibleHotels) {
  mapMarkers.replaceChildren();
  mapCenterLabel.textContent = activeSearch.label;

  if (visibleHotels.length === 0) return;

  const latitudes = visibleHotels.map((hotel) => hotel.lat);
  const longitudes = visibleHotels.map((hotel) => hotel.lng);
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const minLng = Math.min(...longitudes);
  const maxLng = Math.max(...longitudes);
  const latRange = maxLat - minLat || 0.01;
  const lngRange = maxLng - minLng || 0.01;

  visibleHotels.forEach((hotel, index) => {
    const marker = document.createElement("button");
    marker.className = `map-marker${selectedHotelId === hotel.id ? " selected" : ""}`;
    marker.type = "button";
    marker.style.left = `${15 + ((hotel.lng - minLng) / lngRange) * 70}%`;
    marker.style.top = `${17 + ((maxLat - hotel.lat) / latRange) * 62}%`;
    marker.style.zIndex = String(visibleHotels.length - index);
    marker.textContent = `NT$${formatPrice(hotel.price)}`;
    marker.setAttribute("aria-label", `${hotel.name}，每晚 NT$${formatPrice(hotel.price)}`);
    marker.addEventListener("click", () => {
      selectedHotelId = hotel.id;
      renderResults();
      document
        .querySelector(`[data-hotel-id="${hotel.id}"]`)
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    mapMarkers.append(marker);
  });
}

function renderResults() {
  const visibleHotels = getVisibleHotels();
  hotelList.replaceChildren();
  resultsMeta.textContent = `${visibleHotels.length} 間住宿 · ${activeSearch.nights} 晚 · ${activeSearch.guests} 位旅客`;

  if (visibleHotels.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const title = document.createElement("strong");
    title.textContent = "沒有符合條件的住宿";
    const description = document.createElement("p");
    description.textContent = "試著放寬價格、評分或星級條件，再看看其他選擇。";
    empty.append(title, description);
    hotelList.append(empty);
  } else {
    visibleHotels.forEach((hotel) => hotelList.append(makeHotelCard(hotel)));
  }

  renderMap(visibleHotels);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const destination = matchDestination(destinationInput.value);

  if (!destination) {
    window.alert("展示版目前提供台北、台中、台南、高雄與部分地區的住宿資料。");
    destinationInput.focus();
    return;
  }

  if (!checkInInput.value || !checkOutInput.value) {
    window.alert("請選擇入住與退房日期。");
    return;
  }

  const nights = getNights(checkInInput.value, checkOutInput.value);
  if (nights < 1) {
    window.alert("退房日期必須晚於入住日期。");
    checkOutInput.focus();
    return;
  }

  activeSearch = {
    destination: destination.label,
    label: destination.label,
    city: destination.city,
    center: destination.center,
    nights,
    guests: Number(guestsInput.value),
  };
  headingDestination.textContent = destination.label;
  selectedHotelId = null;
  renderResults();
  document.querySelector("#results").scrollIntoView({ behavior: "smooth" });
});

checkInInput.addEventListener("change", () => {
  if (!checkInInput.value) return;

  const nextDay = new Date(`${checkInInput.value}T00:00:00`);
  nextDay.setDate(nextDay.getDate() + 1);
  checkOutInput.min = toDateInputValue(nextDay);
  if (checkOutInput.value < checkOutInput.min) {
    checkOutInput.value = checkOutInput.min;
  }
});

[sortInput, maxPriceInput, minRatingInput, minStarsInput].forEach((control) => {
  control.addEventListener("change", renderResults);
});

clearFiltersButton.addEventListener("click", () => {
  maxPriceInput.value = "0";
  minRatingInput.value = "0";
  minStarsInput.value = "0";
  sortInput.value = "recommended";
  renderResults();
});

renderResults();
