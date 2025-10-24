const data = [
  {
    id: 1,
    cityName: "Agra",
    price: "35,000",
    image:
      "https://plus.unsplash.com/premium_photo-1697729441569-f706fdd1f71c?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YWdyYXxlbnwwfHwwfHx8MA%3D%3D",
    description:
      "Home to the iconic Taj Mahal, one of the Seven Wonders of the World, Agra is a city steeped in the glorious history of the Mughal Empire. Beyond the breathtaking marble mausoleum, which stands as a testament to eternal love, the city offers other significant historical sites like the massive Agra Fort, a UNESCO World Heritage site that served as the main residence of the emperors. Another must-visit is Fatehpur Sikri, an ancient fortified city that was once the capital of the empire. This city provides a fascinating look into the architectural and cultural grandeur of the Mughal era. Its streets are a blend of bustling life and serene historical reflection.",
  },
  {
    id: 2,
    cityName: "Jaipur",
    price: "45,000",
    image:
      "https://images.unsplash.com/photo-1695395550316-8995ae9d35ff?q=80&w=1156&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Known as the 'Pink City' due to the distinctive color of its buildings, Jaipur is a royal destination filled with magnificent forts and palaces that tell tales of its regal past. The city is a key part of the 'Golden Triangle' tour and is home to the stunning Hawa Mahal, or 'Palace of Winds,' a unique facade with 953 windows. Other impressive landmarks include the sprawling Amer Fort, perched on a hill, and the elegant City Palace, which combines traditional Rajasthani and Mughal architecture. Visitors can explore bustling local bazaars, shop for vibrant textiles and jewelry, and enjoy the rich cultural tapestry of Rajasthan. ",
  },
  {
    id: 3,
    cityName: "New Delhi",
    price: "40,000",
    image:
      "https://plus.unsplash.com/premium_photo-1661919589683-f11880119fb7?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW5kaWElMjBnYXRlfGVufDB8fDB8fHww",
    description:
      "As the bustling capital of India, New Delhi is a vibrant metropolis where historical grandeur meets modern dynamism. Iconic landmarks like the majestic India Gate and the ancient minaret of Qutub Minar stand as symbols of its rich past. The city is home to numerous UNESCO World Heritage sites, including Humayun's Tomb, an architectural precursor to the Taj Mahal. Beyond the monuments, Delhi's markets like Chandni Chowk in Old Delhi offer a chaotic and sensory overload, while its many parks and modern infrastructure showcase its ever-evolving present. The city provides a comprehensive experience of India's past and present. ",
  },
  {
    id: 4,
    cityName: "Varanasi",
    price: "25,000",
    image:
      "https://images.unsplash.com/photo-1561359313-0639aad49ca6?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmFyYW5hc2l8ZW58MHx8MHx8fDA%3D",
    description:
      "Varanasi, one of the world's oldest continually inhabited cities, is a spiritual hub located on the sacred banks of the Ganges River. It's a key pilgrimage site for Hindus, and its identity is deeply intertwined with the river. The city is known for its many ghats (riverfront steps) where pilgrims perform daily rituals. A boat ride at sunrise to witness the morning rituals is an unforgettable experience. The winding, narrow lanes of the old city are home to countless temples and offer a glimpse into a way of life that has remained unchanged for centuries. The evening Ganga Aarti ceremony, a spectacular fire ritual, is a mesmerizing sight. ",
  },
  {
    id: 5,
    cityName: "Goa",
    price: "30,000",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z29hfGVufDB8fDB8fHww",
    description:
      "Goa is India's premier beach destination, famous for its stunning coastline, vibrant nightlife, and a unique blend of Indian and Portuguese cultures. With over 100 km of coastline, it offers a wide range of beaches, from the lively Baga and Calangute with their shacks and water sports to the more serene and secluded beaches of South Goa. The state's rich history is reflected in its beautiful churches and cathedrals, such as the Basilica of Bom Jesus, a UNESCO World Heritage site. Beyond the beaches, you can explore spice plantations, enjoy a variety of water activities, and indulge in a diverse food scene that blends local and international flavors. ",
  },
  {
    id: 6,
    cityName: "Mumbai",
    price: "40,000",
    image:
      "https://images.unsplash.com/photo-1562979314-bee7453e911c?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bXVtYmFpfGVufDB8fDB8fHww",
    description:
      "As the financial and entertainment capital of India, Mumbai is a bustling metropolis known for its fast-paced lifestyle and ambitious spirit. It's a city of contrasts, where colonial-era architecture stands alongside modern skyscrapers. The iconic Gateway of India is a must-visit, while the Marine Drive promenade, also known as the Queen's Necklace, is perfect for a stroll. As the home of Bollywood, the Indian film industry, the city is steeped in cinematic magic. Mumbai is also a paradise for food lovers, with a vibrant street food scene offering local delights like Vada Pav and Pav Bhaji. The city's energy is infectious and its diversity is captivating. ",
  },
  {
    id: 7,
    cityName: "Bengaluru",
    price: "30,000",
    image:
      "https://plus.unsplash.com/premium_photo-1697729434815-40ab4970ebc1?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8QmVuZ2FsdXJ1fGVufDB8fDB8fHww",
    description:
      "Known as the 'Silicon Valley of India,' Bengaluru is a modern city with a pleasant climate and a lively atmosphere. While it's a major hub for technology and business, it also offers beautiful green spaces and a vibrant cultural scene. The city is dotted with lovely parks like Cubbon Park and Lalbagh Botanical Garden, earning it the nickname 'Garden City.' Historical monuments like Bangalore Palace and Tipu Sultan's Summer Palace offer a glimpse into its royal past. The city's cosmopolitan nature is evident in its diverse culinary scene, upscale restaurants, and lively nightlife. Bengaluru is a perfect blend of tradition and a progressive, youthful energy.",
  },
  {
    id: 8,
    cityName: "Kolkata",
    price: "30,000",
    image:
      "https://plus.unsplash.com/premium_photo-1697730414399-3d4d9ada98bd?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8a29sa2F0YXxlbnwwfHwwfHx8MA%3D%3D",
    description:
      "The cultural capital of India, Kolkata is a city of grand colonial-era architecture, artistic festivals, and literary heritage. It's a city with a soul, where history and modern life coexist in a beautiful, chaotic harmony. Iconic landmarks include the magnificent Victoria Memorial, a marble monument dedicated to Queen Victoria, and the massive Howrah Bridge, a cantilever bridge that is one of the busiest in the world. The city is famous for its Durga Puja festival, a spectacular celebration of art and culture. You can also explore its bustling street markets, try its delectable sweets like mishti doi, and experience the intellectual and artistic spirit that defines the city. ",
  },
  {
    id: 9,
    cityName: "Amritsar",
    price: "25,000",
    image:
      "https://images.unsplash.com/photo-1587899765642-3f8e3ea67852?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "A spiritual and cultural center of the Sikh religion, Amritsar is home to the stunning Golden Temple (Harmandir Sahib), the most sacred Gurdwara of Sikhism. This golden-domed structure is surrounded by a serene holy tank and is a place of immense peace and devotion. The temple complex offers a community kitchen (langar) that serves thousands of people daily, showcasing the spirit of selfless service. Visitors can also witness the powerful and patriotic Beating Retreat ceremony at the Wagah Border, the border crossing between India and Pakistan, which is a spectacle of synchronized drills and flag-lowering. The city's old town and bazaars are also a treat for tourists. ",
  },
  {
    id: 10,
    cityName: "Udaipur",
    price: "45,000",
    image:
      "https://plus.unsplash.com/premium_photo-1697729844084-c03db2377161?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Often called the 'City of Lakes' and the 'Venice of the East,' Udaipur is a romantic city with a fairytale-like setting. The city is famous for its serene lakes, particularly Lake Pichola, where the magnificent Lake Palace seems to float on the water. Grand palaces like the City Palace, a complex of courtyards and gardens, and the monsoon palace of Sajjan Garh, perched high above the city, offer panoramic views. Its narrow, winding streets are filled with ornate havelis, vibrant shops, and traditional art. Udaipur’s charm lies in its royal heritage, breathtaking scenery, and tranquil ambiance, making it a popular destination for tourists seeking a blend of culture and romance. ",
  },
];

export default data;
