import type { Trip } from "./types";

export const trip: Trip = {
  title: "Japan Family Trip",
  startDate: "2027-04-12",
  endDate: "2027-04-15",
  days: [
    {
      id: "day-1",
      dayNumber: 1,
      areaName: "Asakusa & Skytree",
      summary:
        "Historic temple grounds, snack-lined lanes, and panoramic tower views.",
      emoji: "⛩️",
      travelTip:
        "Asakusa Station (Ginza Line Exit 1) has an elevator straight to street level—skip the main Kaminarimon stairs if pushing a stroller.",
      stops: [
        {
          id: "senso-ji",
          name: "Senso-ji Temple & Kaminarimon",
          timeSlot: "09:00 – 10:30",
          description:
            "Tokyo's oldest Buddhist temple featuring the giant red lantern gate and a wide, flat courtyard easy for kids to explore.",
          familyNotes: [
            "Stroller-friendly flat stone paths",
            "Accessible restrooms near Hozomon Gate",
            "Arrive before 10:00 to beat tour crowds",
          ],
          lat: 35.7148,
          lng: 139.7967,
          food: {
            konbini: "7-Eleven Asakusa Kaminarimon (onigiri & fruit cups)",
            restaurant: "Asakusa Imahan (kids sukiyaki bento & tatami seating)",
          },
        },
        {
          id: "nakamise-street",
          name: "Nakamise-dori & Sumida Park Walk",
          timeSlot: "10:30 – 12:30",
          description:
            "Traditional shopping approach leading toward the Sumida River walkway with fresh melonpan, ningyo-yaki sponge cakes, and playground swings.",
          familyNotes: [
            "Eat snacks while standing near stalls (no walking while eating)",
            "Sumida Park has shaded benches & small playground",
            "Flat riverside pedestrian bridge (Sumida River Walk) to Skytree",
          ],
          lat: 35.7126,
          lng: 139.7964,
          food: {
            konbini:
              "FamilyMart Asakusa 2-Chome (fried chicken & chilled milk)",
            restaurant: "Sometaro Okonomiyaki (fun tabletop griddle lunch)",
          },
        },
        {
          id: "tokyo-skytree",
          name: "Tokyo Skytree & Solamachi Mall",
          timeSlot: "13:30 – 16:30",
          description:
            "350m Tembo Deck with glass floor panels kids love, connected to Tokyo Solamachi mall with a Pokemon Center and Sumida Aquarium.",
          familyNotes: [
            "Kids under 6 enter Skytree free",
            "Full baby nursing rooms & stroller rentals on 4F",
            "Has indoor rest areas & seating",
          ],
          lat: 35.7101,
          lng: 139.8107,
          food: {
            konbini: "7-Eleven Tokyo Solamachi 1F",
            restaurant:
              "Kua Aina Burgers Solamachi 4F (kids burger sets & high chairs)",
          },
        },
      ],
    },
    {
      id: "day-2",
      dayNumber: 2,
      areaName: "Ueno & Akihabara",
      summary:
        "Giant pandas, wide park lawns, bustling market stalls, and retro arcades.",
      emoji: "🐼",
      travelTip:
        "Keep Ueno Park for the morning while energy is high, then take a 15-minute afternoon break at the shaded fountain plaza before heading into loud Akihabara.",
      stops: [
        {
          id: "ueno-zoo",
          name: "Ueno Zoological Gardens",
          timeSlot: "09:30 – 12:00",
          description:
            "Japan's oldest zoo inside Ueno Park, famous for giant pandas, polar bears, and a gentle kids' petting zoo area.",
          familyNotes: [
            "Elementary school age & under enter free",
            "Stroller rentals available at East Gate (500 yen)",
            "Has rest areas & shaded picnic tables",
          ],
          lat: 35.7165,
          lng: 139.7713,
          food: {
            konbini: "NewDays JR Ueno Station Park Exit",
            restaurant: "Ueno Seiyoken Café (kids omurice & curry plates)",
          },
        },
        {
          id: "ameyoko",
          name: "Ameyoko Shopping Street",
          timeSlot: "12:30 – 14:00",
          description:
            "Lively open-air market under the JR tracks packed with fresh fruit skewers, taiyaki fish waffles, and discounted snacks.",
          familyNotes: [
            "Best walked with kids holding hands (narrow & busy)",
            "Fresh cut pineapple & strawberry skewers for quick energy",
            "Coin lockers at JR Ueno Station for heavy bags",
          ],
          lat: 35.7089,
          lng: 139.7745,
          food: {
            konbini: "Lawson Ueno 6-Chome",
            restaurant:
              "Kaiten Sushi Edo-ko (conveyor belt sushi with kids plates)",
          },
        },
        {
          id: "akihabara",
          name: "Akihabara Electric Town & Yodobashi",
          timeSlot: "14:30 – 17:00",
          description:
            "Multi-floor toy and capsule-gachapon paradise at Yodobashi Akiba plus family-friendly claw machine floors at GiGO.",
          familyNotes: [
            "Yodobashi Akiba 6F has huge toy demo tables & clean restrooms",
            "Elevators inside Yodobashi are stroller-friendly",
            "Arcade upper floors can be noisy—bring ear protection for toddlers",
          ],
          lat: 35.6984,
          lng: 139.7731,
          food: {
            konbini: "7-Eleven Sotokanda 1-Chome",
            restaurant:
              "Yodobashi Akiba 8F Restaurant Floor (tonkatsu & udon with kids sets)",
          },
        },
      ],
    },
    {
      id: "day-3",
      dayNumber: 3,
      areaName: "Shibuya & Harajuku",
      summary:
        "Forested shrine paths, crepe treats, Hachiko statue, and sky-high views.",
      emoji: "🌲",
      travelTip:
        "Walk south from Harajuku down Cat Street toward Shibuya instead of taking the train one stop—it is flat, stroller-friendly, and avoids station transfers.",
      stops: [
        {
          id: "meiji-shrine",
          name: "Meiji Jingu Shrine",
          timeSlot: "09:00 – 10:30",
          description:
            "Tranquil 170-acre evergreen forest right next to Harajuku Station with towering wooden torii gates and sake barrel walls.",
          familyNotes: [
            "Crushed gravel main path works best with larger stroller wheels",
            "Restroom & resting lounge at Bunkakan building near main shrine",
            "Cool and shaded even on sunny mornings",
          ],
          lat: 35.6764,
          lng: 139.6993,
          food: {
            konbini: "NewDays Harajuku Station",
            restaurant:
              "Mori no Terrace (on-site forest cafe with kids udon & seating)",
          },
        },
        {
          id: "takeshita-street",
          name: "Takeshita Street & Yoyogi Park Edge",
          timeSlot: "10:45 – 12:30",
          description:
            "Colorful Harajuku lane known for rainbow cotton candy, strawberry crepes, and character shops like Kiddy Land nearby on Omotesando.",
          familyNotes: [
            "Fold strollers on Takeshita Street during midday crowds",
            "Kiddy Land (5 min away) has 4 floors of Snoopy, Totoro & Kirby",
            "Yoyogi Park lawn across the road is ideal for kid run-around time",
          ],
          lat: 35.6715,
          lng: 139.7031,
          food: {
            konbini: "7-Eleven Jingumae 1-Chome",
            restaurant:
              "Eggs ’n Things Harajuku (pancake stacks & kids plates)",
          },
        },
        {
          id: "shibuya-crossing",
          name: "Hachiko Statue & Shibuya Scramble",
          timeSlot: "14:00 – 16:30",
          description:
            "See the loyal dog statue, watch hundreds cross at once from Magnet by Shibuya 109 or Shibuya Sky, and browse the Nintendo Tokyo store in Parco.",
          familyNotes: [
            "Stroller-friendly elevators in Shibuya Scramble Square & Parco",
            "Nintendo & Pokemon Center on Shibuya Parco 6F",
            "Kids under 3 free at Shibuya Sky (book timed tickets ahead)",
          ],
          lat: 35.6595,
          lng: 139.7004,
          food: {
            konbini: "FamilyMart Shibuya Dogenzaka",
            restaurant:
              "Ichiran or Genki Sushi Shibuya (touchscreen train-delivered sushi)",
          },
        },
      ],
    },
    {
      id: "day-4",
      dayNumber: 4,
      areaName: "Odaiba Waterfront",
      summary:
        "Interactive digital art, sandy bay beach, giant Gundam, and mall dining.",
      emoji: "🤖",
      travelTip:
        "Sit at the very front of the automated Yurikamome monorail from Shimbashi to Odaiba—there is no driver, so kids get a thrilling front-window view over Rainbow Bridge.",
      stops: [
        {
          id: "teamlab-planets",
          name: "teamLab Planets TOKYO (Toyosu)",
          timeSlot: "09:30 – 11:30",
          description:
            "Barefoot immersive digital art museum where kids wade through warm knee-deep koi projections and walk through floating flower gardens.",
          familyNotes: [
            "Shorts recommended (water reaches toddler knees; free shorts loaned)",
            "Free stroller parking & lockers at entrance",
            "Kids under 3 enter free",
          ],
          lat: 35.6491,
          lng: 139.7898,
          food: {
            konbini: "7-Eleven Toyosu 6-Chome (right outside exit)",
            restaurant: "Vegan Ramen UZU Tokyo (on-site outdoor seating)",
          },
        },
        {
          id: "odaiba-seaside-park",
          name: "Odaiba Seaside Park & Statue of Liberty",
          timeSlot: "12:00 – 14:00",
          description:
            "Wide sandy beach promenade overlooking Rainbow Bridge with flat wooden boardwalks and open space for kids to play.",
          familyNotes: [
            "100% stroller-friendly boardwalk",
            "Shaded deck benches & public restrooms along Marine House",
            "Great family photo spot with Rainbow Bridge backdrop",
          ],
          lat: 35.6308,
          lng: 139.7765,
          food: {
            konbini: "Lawson Odaiba Kaihin Koen",
            restaurant:
              "Bills Odaiba (ricotta hotcakes, kids menu & high chairs)",
          },
        },
        {
          id: "aqua-city-divercity",
          name: "Aqua City & DiverCity Unicorn Gundam",
          timeSlot: "14:30 – 17:30",
          description:
            "Connected waterfront malls featuring the life-size transforming Unicorn Gundam statue outside DiverCity and indoor family entertainment.",
          familyNotes: [
            "Gundam transformation show runs every 2 hours in afternoon",
            "Full baby care rooms, stroller loans & wide elevators",
            "Has indoor rest areas",
          ],
          lat: 35.6254,
          lng: 139.7755,
          food: {
            konbini: "7-Eleven DiverCity Tokyo Plaza 2F",
            restaurant: "Aqua City 5F Ramen Kokugikan Mai or Kura Sushi",
          },
        },
      ],
    },
  ],
};
