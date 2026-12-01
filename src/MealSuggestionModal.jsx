import { useEffect, useRef, useState } from "react";
import { Clock, RefreshCw, Utensils, X } from "lucide-react";
import { formatNumber } from "./calendarFormatting";
import { translations } from "./translations";

const meals = [
  {
    id: "chicken-pandan",
    minutes: 40,
    en: { name: "Pandan chicken", description: "Chicken, pandan leaves, garlic, oyster sauce, soy sauce, black pepper." },
    km: { name: "មាន់រុំស្លឹកតយ", description: "សាច់មាន់, ស្លឹកតយ, ខ្ទឹមស, ទឹកប្រេងខ្យង, ទឹកស៊ីអ៊ីវ, ម្រេចខ្មៅ។" },
  },
  {
    id: "chicken-red-curry",
    minutes: 40,
    en: { name: "Thai red chicken curry", description: "Chicken, red curry paste, coconut milk, bamboo shoots, bell peppers, basil." },
    km: { name: "ការីក្រហមសាច់មាន់", description: "សាច់មាន់, គ្រឿងការីក្រហម, ខ្ទិះដូង, ឬស្សី, ម្ទេសប្លោក, ស្លឹកម្រះព្រៅ។" },
  },
  {
    id: "chicken-spinach",
    minutes: 25,
    en: { name: "Chicken and spinach stir-fry", description: "Chicken, spinach, garlic, onion, soy sauce, sesame oil." },
    km: { name: "មាន់ឆាស្ពៃស្ពីណាច", description: "សាច់មាន់, ស្ពៃស្ពីណាច, ខ្ទឹមស, ខ្ទឹមបារាំង, ទឹកស៊ីអ៊ីវ, ប្រេងល្ង។" },
  },
  {
    id: "chicken-sesame",
    minutes: 30,
    en: { name: "Sesame chicken", description: "Chicken, sesame seeds, honey, soy sauce, garlic, ginger, cornstarch." },
    km: { name: "មាន់ឆាល្ង", description: "សាច់មាន់, គ្រាប់ល្ង, ទឹកឃ្មុំ, ទឹកស៊ីអ៊ីវ, ខ្ទឹមស, ខ្ញី, ម្សៅពោត។" },
  },
  {
    id: "chicken-udon",
    minutes: 25,
    en: { name: "Chicken udon noodles", description: "Chicken, udon noodles, mushrooms, cabbage, carrots, soy sauce, spring onions." },
    km: { name: "មីអ៊ូដុងសាច់មាន់", description: "សាច់មាន់, មីអ៊ូដុង, ផ្សិត, ស្ពៃក្តោប, ការ៉ុត, ទឹកស៊ីអ៊ីវ, ស្លឹកខ្ទឹម។" },
  },
  {
    id: "chicken-lime-leaf",
    minutes: 30,
    en: { name: "Kaffir lime chicken", description: "Chicken, kaffir lime leaves, lemongrass, garlic, chili, fish sauce." },
    km: { name: "មាន់ឆាស្លឹកក្រូចសើច", description: "សាច់មាន់, ស្លឹកក្រូចសើច, គល់ស្លឹកគ្រៃ, ខ្ទឹមស, ម្ទេស, ទឹកត្រី។" },
  },
  {
    id: "chicken-potato-skillet",
    minutes: 35,
    en: { name: "Chicken potato skillet", description: "Chicken, potatoes, carrots, onions, garlic, butter, black pepper." },
    km: { name: "មាន់ឆាដំឡូងបារាំង", description: "សាច់មាន់, ដំឡូងបារាំង, ការ៉ុត, ខ្ទឹមបារាំង, ខ្ទឹមស, ប៊ឺ, ម្រេចខ្មៅ។" },
  },
  {
    id: "chicken-spinach-pasta",
    minutes: 30,
    en: { name: "Chicken spinach pasta", description: "Chicken, pasta, spinach, cream, garlic, parmesan cheese." },
    km: { name: "ប៉ាស្តាមាន់និងស្ពៃស្ពីណាច", description: "សាច់មាន់, ប៉ាស្តា, ស្ពៃស្ពីណាច, ក្រែម, ខ្ទឹមស, ឈីសប៉ាមេសាន។" },
  },
  {
    id: "chicken-pineapple-rice",
    minutes: 25,
    en: { name: "Pineapple chicken fried rice", description: "Chicken, rice, pineapple, eggs, carrots, peas, cashew nuts." },
    km: { name: "បាយឆាមាន់ម្នាស់", description: "សាច់មាន់, បាយ, ម្នាស់, ស៊ុត, ការ៉ុត, សណ្តែកបៃតង, គ្រាប់ស្វាយចន្ទី។" },
  },
  {
    id: "chicken-cheese-bake",
    minutes: 40,
    en: { name: "Cheesy baked chicken", description: "Chicken, mozzarella cheese, tomatoes, potatoes, garlic, butter, oregano." },
    km: { name: "មាន់ដុតឈីស", description: "សាច់មាន់, ឈីសម៉ូហ្សារ៉េឡា, ប៉េងប៉ោះ, ដំឡូងបារាំង, ខ្ទឹមស, ប៊ឺ, គ្រឿងទេសអូរីហ្គាណូ។" },
  },
  {
    id: "pork-satay",
    minutes: 35,
    en: { name: "Pork satay", description: "Pork, coconut milk, turmeric, lemongrass, garlic, peanuts, curry powder." },
    km: { name: "សាច់ជ្រូកសាតេ", description: "សាច់ជ្រូក, ខ្ទិះដូង, រមៀត, គល់ស្លឹកគ្រៃ, ខ្ទឹមស, សណ្តែកដី, ម្សៅការី។" },
  },
  {
    id: "pork-lettuce-wraps",
    minutes: 25,
    en: { name: "Pork lettuce wraps", description: "Minced pork, lettuce, carrots, cucumber, garlic, soy sauce, lime." },
    km: { name: "សាច់ជ្រូករុំសាឡាត់", description: "សាច់ជ្រូកចិញ្ច្រាំ, សាឡាត់, ការ៉ុត, ត្រសក់, ខ្ទឹមស, ទឹកស៊ីអ៊ីវ, ក្រូចឆ្មា។" },
  },
  {
    id: "pork-pumpkin-curry",
    minutes: 40,
    en: { name: "Pork pumpkin curry", description: "Pork, pumpkin, coconut milk, curry paste, potatoes, onions." },
    km: { name: "ការីសាច់ជ្រូកល្ពៅ", description: "សាច់ជ្រូក, ល្ពៅ, ខ្ទិះដូង, គ្រឿងការី, ដំឡូងបារាំង, ខ្ទឹមបារាំង។" },
  },
  {
    id: "pork-noodle-salad",
    minutes: 25,
    en: { name: "Pork noodle salad", description: "Pork, rice noodles, cucumber, carrots, lettuce, mint, lime dressing." },
    km: { name: "ញាំមីសាច់ជ្រូក", description: "សាច់ជ្រូក, គុយទាវ, ត្រសក់, ការ៉ុត, សាឡាត់, ជីអង្កាម, ទឹកញាំក្រូចឆ្មា។" },
  },
  {
    id: "pork-pineapple",
    minutes: 30,
    en: { name: "Pork and pineapple stir-fry", description: "Pork, pineapple, bell peppers, onions, garlic, soy sauce." },
    km: { name: "ឆាសាច់ជ្រូកម្នាស់", description: "សាច់ជ្រូក, ម្នាស់, ម្ទេសប្លោក, ខ្ទឹមបារាំង, ខ្ទឹមស, ទឹកស៊ីអ៊ីវ។" },
  },
  {
    id: "pork-tomato-omelet",
    minutes: 20,
    en: { name: "Pork tomato omelet", description: "Eggs, minced pork, tomatoes, onion, spring onions, fish sauce." },
    km: { name: "ពងទាចៀនសាច់ជ្រូកប៉េងប៉ោះ", description: "ស៊ុត, សាច់ជ្រូកចិញ្ច្រាំ, ប៉េងប៉ោះ, ខ្ទឹមបារាំង, ស្លឹកខ្ទឹម, ទឹកត្រី។" },
  },
  {
    id: "pork-bok-choy",
    minutes: 25,
    en: { name: "Pork and bok choy", description: "Pork, bok choy, garlic, ginger, oyster sauce, soy sauce." },
    km: { name: "ឆាសាច់ជ្រូកស្ពៃបូកឆយ", description: "សាច់ជ្រូក, ស្ពៃបូកឆយ, ខ្ទឹមស, ខ្ញី, ទឹកប្រេងខ្យង, ទឹកស៊ីអ៊ីវ។" },
  },
  {
    id: "pork-bbq-noodles",
    minutes: 25,
    en: { name: "BBQ pork noodles", description: "Pork, egg noodles, barbecue sauce, cabbage, carrots, garlic, spring onions." },
    km: { name: "មីឆាសាច់ជ្រូកអាំង", description: "សាច់ជ្រូក, មីស៊ុត, ទឹកជ្រលក់សាច់អាំង, ស្ពៃក្តោប, ការ៉ុត, ខ្ទឹមស, ស្លឹកខ្ទឹម។" },
  },
  {
    id: "pork-banana-blossom",
    minutes: 30,
    en: { name: "Pork banana blossom salad", description: "Pork, banana blossom, carrots, peanuts, mint, lime, fish sauce." },
    km: { name: "ញាំត្រយូងចេកសាច់ជ្រូក", description: "សាច់ជ្រូក, ត្រយូងចេក, ការ៉ុត, សណ្តែកដី, ជីអង្កាម, ក្រូចឆ្មា, ទឹកត្រី។" },
  },
  {
    id: "pork-sesame-rice",
    minutes: 25,
    en: { name: "Sesame pork rice bowl", description: "Pork, rice, sesame seeds, broccoli, carrots, garlic, soy sauce." },
    km: { name: "បាយសាច់ជ្រូកល្ង", description: "សាច់ជ្រូក, បាយ, គ្រាប់ល្ង, ប្រូខូលី, ការ៉ុត, ខ្ទឹមស, ទឹកស៊ីអ៊ីវ។" },
  },
  {
    id: "beef-satay",
    minutes: 35,
    en: { name: "Beef satay skewers", description: "Beef, coconut milk, turmeric, lemongrass, garlic, peanuts, curry powder." },
    km: { name: "សាច់គោសាតេ", description: "សាច់គោ, ខ្ទិះដូង, រមៀត, គល់ស្លឹកគ្រៃ, ខ្ទឹមស, សណ្តែកដី, ម្សៅការី។" },
  },
  {
    id: "beef-larb",
    minutes: 25,
    en: { name: "Thai beef larb", description: "Minced beef, mint, shallots, lime juice, fish sauce, chili, toasted rice powder." },
    km: { name: "ឡាបសាច់គោ", description: "សាច់គោចិញ្ច្រាំ, ជីអង្កាម, ខ្ទឹមក្រហម, ទឹកក្រូចឆ្មា, ទឹកត្រី, ម្ទេស, អង្ករលីងកិន។" },
  },
  {
    id: "beef-curry-noodles",
    minutes: 35,
    en: { name: "Beef curry noodles", description: "Beef, egg noodles, coconut milk, curry paste, bean sprouts, lime." },
    km: { name: "មីការីសាច់គោ", description: "សាច់គោ, មីស៊ុត, ខ្ទិះដូង, គ្រឿងការី, សណ្តែកបណ្តុះ, ក្រូចឆ្មា។" },
  },
  {
    id: "beef-cauliflower",
    minutes: 25,
    en: { name: "Beef and cauliflower stir-fry", description: "Beef, cauliflower, garlic, carrots, oyster sauce, soy sauce." },
    km: { name: "ឆាសាច់គោផ្កាខាត់ណា", description: "សាច់គោ, ផ្កាខាត់ណា, ខ្ទឹមស, ការ៉ុត, ទឹកប្រេងខ្យង, ទឹកស៊ីអ៊ីវ។" },
  },
  {
    id: "beef-zucchini",
    minutes: 25,
    en: { name: "Beef and zucchini stir-fry", description: "Beef, zucchini, garlic, onion, soy sauce, sesame oil, black pepper." },
    km: { name: "ឆាសាច់គោល្ពៅខ្ចី", description: "សាច់គោ, ល្ពៅខ្ចី, ខ្ទឹមស, ខ្ទឹមបារាំង, ទឹកស៊ីអ៊ីវ, ប្រេងល្ង, ម្រេចខ្មៅ។" },
  },
  {
    id: "beef-udon",
    minutes: 25,
    en: { name: "Beef udon noodles", description: "Beef, udon noodles, mushrooms, bok choy, soy sauce, ginger, spring onions." },
    km: { name: "មីអ៊ូដុងសាច់គោ", description: "សាច់គោ, មីអ៊ូដុង, ផ្សិត, ស្ពៃបូកឆយ, ទឹកស៊ីអ៊ីវ, ខ្ញី, ស្លឹកខ្ទឹម។" },
  },
  {
    id: "beef-rice-paper-rolls",
    minutes: 30,
    en: { name: "Beef rice paper rolls", description: "Beef, rice paper, lettuce, cucumber, carrots, mint, vermicelli." },
    km: { name: "ណែមស្រស់សាច់គោ", description: "សាច់គោ, ក្រដាសរុំណែម, សាឡាត់, ត្រសក់, ការ៉ុត, ជីអង្កាម, មីសួរ។" },
  },
  {
    id: "beef-pumpkin",
    minutes: 40,
    en: { name: "Beef pumpkin stew", description: "Beef, pumpkin, potatoes, carrots, onions, garlic, beef broth." },
    km: { name: "ស៊ុបសាច់គោល្ពៅ", description: "សាច់គោ, ល្ពៅ, ដំឡូងបារាំង, ការ៉ុត, ខ្ទឹមបារាំង, ខ្ទឹមស, ទឹកស៊ុបសាច់គោ។" },
  },
  {
    id: "beef-bulgogi",
    minutes: 25,
    en: { name: "Korean beef bulgogi", description: "Beef, soy sauce, sesame oil, garlic, pear, sugar, sesame seeds." },
    km: { name: "សាច់គោប៊ុលហ្គោគីកូរ៉េ", description: "សាច់គោ, ទឹកស៊ីអ៊ីវ, ប្រេងល្ង, ខ្ទឹមស, ផ្លែសារី, ស្ករ, គ្រាប់ល្ង។" },
  },
  {
    id: "beef-sesame-noodles",
    minutes: 25,
    en: { name: "Sesame beef noodles", description: "Beef, noodles, sesame seeds, cucumber, carrots, soy sauce, garlic." },
    km: { name: "មីល្ងសាច់គោ", description: "សាច់គោ, មី, គ្រាប់ល្ង, ត្រសក់, ការ៉ុត, ទឹកស៊ីអ៊ីវ, ខ្ទឹមស។" },
  },
  {
    id: "fish-herb-steam",
    minutes: 30,
    en: { name: "Steamed fish with herbs", description: "Whole fish, lemongrass, ginger, garlic, lime, cilantro, fish sauce." },
    km: { name: "ត្រីចំហុយជាមួយជី", description: "ត្រីទាំងមូល, គល់ស្លឹកគ្រៃ, ខ្ញី, ខ្ទឹមស, ក្រូចឆ្មា, ជីវ៉ាន់ស៊ុយ, ទឹកត្រី។" },
  },
  {
    id: "fish-coconut-lemongrass",
    minutes: 35,
    en: { name: "Fish coconut lemongrass curry", description: "Fish, coconut milk, lemongrass, turmeric, garlic, chili, lime leaves." },
    km: { name: "ការីត្រីខ្ទិះដូងស្លឹកគ្រៃ", description: "ត្រី, ខ្ទិះដូង, គល់ស្លឹកគ្រៃ, រមៀត, ខ្ទឹមស, ម្ទេស, ស្លឹកក្រូចសើច។" },
  },
  {
    id: "fish-papaya-soup",
    minutes: 35,
    en: { name: "Fish green papaya soup", description: "Fish, green papaya, tomatoes, tamarind, garlic, fish sauce, herbs." },
    km: { name: "សម្លត្រីល្ហុងខ្ចី", description: "ត្រី, ល្ហុងខ្ចី, ប៉េងប៉ោះ, អំពិលទុំ, ខ្ទឹមស, ទឹកត្រី, ជី។" },
  },
  {
    id: "fish-rice-paper",
    minutes: 30,
    en: { name: "Fish rice paper wraps", description: "Fish fillets, rice paper, lettuce, cucumber, carrots, mint, vermicelli." },
    km: { name: "ណែមស្រស់ត្រី", description: "សាច់ត្រី, ក្រដាសរុំណែម, សាឡាត់, ត្រសក់, ការ៉ុត, ជីអង្កាម, មីសួរ។" },
  },
  {
    id: "fish-panko",
    minutes: 30,
    en: { name: "Crispy panko fish", description: "Fish fillets, panko breadcrumbs, eggs, flour, lemon, lettuce, mayonnaise." },
    km: { name: "ត្រីបំពងម្សៅនំប៉័ងស្រួយ", description: "សាច់ត្រី, ម្សៅនំប៉័ងផាន់កូ, ស៊ុត, ម្សៅស្រូវសាលី, ក្រូចឆ្មា, សាឡាត់, ម៉ាយ៉ូណេស។" },
  },
  {
    id: "fish-sweet-potato",
    minutes: 35,
    en: { name: "Fish and sweet potato tray bake", description: "Fish fillets, sweet potatoes, carrots, garlic, olive oil, lemon, herbs." },
    km: { name: "ត្រីដុតជាមួយដំឡូងជ្វា", description: "សាច់ត្រី, ដំឡូងជ្វា, ការ៉ុត, ខ្ទឹមស, ប្រេងអូលីវ, ក្រូចឆ្មា, ជី។" },
  },
  {
    id: "salmon-teriyaki",
    minutes: 25,
    en: { name: "Salmon teriyaki rice", description: "Salmon, rice, teriyaki sauce, garlic, ginger, broccoli, sesame seeds." },
    km: { name: "បាយត្រីសាល់ម៉ុនតេរីយ៉ាគី", description: "ត្រីសាល់ម៉ុន, បាយ, ទឹកតេរីយ៉ាគី, ខ្ទឹមស, ខ្ញី, ប្រូខូលី, គ្រាប់ល្ង។" },
  },
  {
    id: "salmon-lemon-rice",
    minutes: 30,
    en: { name: "Lemon salmon rice bowl", description: "Salmon, rice, lemon, butter, garlic, cucumber, avocado." },
    km: { name: "បាយត្រីសាល់ម៉ុនក្រូចឆ្មា", description: "ត្រីសាល់ម៉ុន, បាយ, ក្រូចឆ្មា, ប៊ឺ, ខ្ទឹមស, ត្រសក់, ផ្លែបឺរ។" },
  },
  {
    id: "salmon-pasta",
    minutes: 30,
    en: { name: "Creamy salmon pasta", description: "Salmon, pasta, cream, garlic, spinach, parmesan cheese, lemon." },
    km: { name: "ប៉ាស្តាត្រីសាល់ម៉ុនក្រែម", description: "ត្រីសាល់ម៉ុន, ប៉ាស្តា, ក្រែម, ខ្ទឹមស, ស្ពៃស្ពីណាច, ឈីសប៉ាមេសាន, ក្រូចឆ្មា។" },
  },
  {
    id: "salmon-vegetable",
    minutes: 35,
    en: { name: "Salmon with roasted vegetables", description: "Salmon, broccoli, carrots, potatoes, olive oil, garlic, black pepper." },
    km: { name: "ត្រីសាល់ម៉ុនដុតជាមួយបន្លែ", description: "ត្រីសាល់ម៉ុន, ប្រូខូលី, ការ៉ុត, ដំឡូងបារាំង, ប្រេងអូលីវ, ខ្ទឹមស, ម្រេចខ្មៅ។" },
  },
  {
    id: "shrimp-papaya-salad",
    minutes: 20,
    en: { name: "Shrimp green papaya salad", description: "Shrimp, green papaya, carrots, tomatoes, peanuts, lime, fish sauce." },
    km: { name: "ញាំល្ហុងបង្គា", description: "បង្គា, ល្ហុងខ្ចី, ការ៉ុត, ប៉េងប៉ោះ, សណ្តែកដី, ក្រូចឆ្មា, ទឹកត្រី។" },
  },
  {
    id: "shrimp-satay",
    minutes: 25,
    en: { name: "Shrimp satay skewers", description: "Shrimp, coconut milk, turmeric, garlic, lemongrass, peanuts, lime." },
    km: { name: "បង្គាសាតេ", description: "បង្គា, ខ្ទិះដូង, រមៀត, ខ្ទឹមស, គល់ស្លឹកគ្រៃ, សណ្តែកដី, ក្រូចឆ្មា។" },
  },
  {
    id: "shrimp-cucumber-noodles",
    minutes: 20,
    en: { name: "Shrimp cucumber noodle salad", description: "Shrimp, rice vermicelli, cucumber, carrots, mint, lime, fish sauce." },
    km: { name: "ញាំមីសួរបង្គាត្រសក់", description: "បង្គា, មីសួរ, ត្រសក់, ការ៉ុត, ជីអង្កាម, ក្រូចឆ្មា, ទឹកត្រី។" },
  },
  {
    id: "shrimp-coconut-rice",
    minutes: 30,
    en: { name: "Shrimp coconut rice", description: "Shrimp, rice, coconut milk, garlic, ginger, carrots, spring onions." },
    km: { name: "បាយបង្គាខ្ទិះដូង", description: "បង្គា, បាយ, ខ្ទិះដូង, ខ្ទឹមស, ខ្ញី, ការ៉ុត, ស្លឹកខ្ទឹម។" },
  },
  {
    id: "squid-pineapple",
    minutes: 25,
    en: { name: "Sweet and sour squid", description: "Squid, pineapple, tomatoes, bell peppers, onion, garlic, vinegar." },
    km: { name: "មឹកឆាជូរអែមម្នាស់", description: "មឹក, ម្នាស់, ប៉េងប៉ោះ, ម្ទេសប្លោក, ខ្ទឹមបារាំង, ខ្ទឹមស, ទឹកខ្មេះ។" },
  },
  {
    id: "mussels-tomato",
    minutes: 30,
    en: { name: "Mussels in tomato sauce", description: "Mussels, tomatoes, garlic, onion, parsley, olive oil, black pepper." },
    km: { name: "ខ្យងសមុទ្រទឹកប៉េងប៉ោះ", description: "ខ្យងសមុទ្រ, ប៉េងប៉ោះ, ខ្ទឹមស, ខ្ទឹមបារាំង, ជីវ៉ាន់ស៊ុយ, ប្រេងអូលីវ, ម្រេចខ្មៅ។" },
  },
  {
    id: "tofu-satay",
    minutes: 25,
    en: { name: "Tofu satay bowl", description: "Tofu, coconut milk, peanuts, cucumber, carrots, rice, curry powder." },
    km: { name: "បាយតៅហ៊ូសាតេ", description: "តៅហ៊ូ, ខ្ទិះដូង, សណ្តែកដី, ត្រសក់, ការ៉ុត, បាយ, ម្សៅការី។" },
  },
  {
    id: "tofu-kimchi",
    minutes: 25,
    en: { name: "Korean tofu kimchi rice", description: "Tofu, kimchi, rice, garlic, sesame oil, spring onions, sesame seeds." },
    km: { name: "បាយតៅហ៊ូគីមឈីកូរ៉េ", description: "តៅហ៊ូ, គីមឈី, បាយ, ខ្ទឹមស, ប្រេងល្ង, ស្លឹកខ្ទឹម, គ្រាប់ល្ង។" },
  },
  {
    id: "tofu-peanut-noodles",
    minutes: 25,
    en: { name: "Tofu peanut noodles", description: "Tofu, noodles, peanut butter, soy sauce, carrots, cucumber, lime." },
    km: { name: "មីឆាតៅហ៊ូទឹកសណ្តែកដី", description: "តៅហ៊ូ, មី, ប៊ឺសណ្តែកដី, ទឹកស៊ីអ៊ីវ, ការ៉ុត, ត្រសក់, ក្រូចឆ្មា។" },
  },
  {
    id: "eggplant-chickpea",
    minutes: 35,
    en: { name: "Eggplant chickpea curry", description: "Eggplant, chickpeas, coconut milk, tomatoes, curry powder, garlic, onion." },
    km: { name: "ការីត្រប់និងសណ្តែកឈីកភី", description: "ត្រប់, សណ្តែកឈីកភី, ខ្ទិះដូង, ប៉េងប៉ោះ, ម្សៅការី, ខ្ទឹមស, ខ្ទឹមបារាំង។" },
  },
];

const mealsPerBatch = 3;
const mealBatchCount = Math.ceil(meals.length / mealsPerBatch);

function getMealIdeas(dateKey, batch, language) {
  if (!mealBatchCount) return [];
  const day = Date.parse(dateKey) / 86_400_000;
  const start = ((day + batch) % mealBatchCount + mealBatchCount) % mealBatchCount;
  return meals
    .slice(start * mealsPerBatch, (start + 1) * mealsPerBatch)
    .map(({ id, minutes, ...labels }) => ({ id, minutes, ...labels[language] }));
}

export default function MealSuggestionModal({ language, cookName, dateKey, dateLabel, householdSize, groupMembers, onClose }) {
  const dialogRef = useRef(null);
  const [batch, setBatch] = useState(0);
  const copy = translations[language];
  const ideas = getMealIdeas(dateKey, batch, language);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function closeDialog() {
    dialogRef.current.close();
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="meal-title"
      aria-describedby="meal-context"
      onCancel={(event) => {
        event.preventDefault();
        closeDialog();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDialog();
      }}
      className="meal-dialog fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-3xl border shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm"
    >
      <div className="p-5 sm:p-6">
        <header className="mb-5 flex items-start gap-3">
          <span className="accent-soft grid size-10 shrink-0 place-items-center rounded-xl">
            <Utensils size={18} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="meal-title" className="text-xl font-semibold leading-snug">{copy.suggestions}</h2>
            <p id="meal-context" className="muted mt-1 text-sm leading-relaxed">
              {copy.cookTurn(cookName)} · {dateLabel}
            </p>
          </div>
          <button type="button" onClick={closeDialog} aria-label={copy.close} className="control grid size-9 shrink-0 place-items-center rounded-full">
            <X size={17} aria-hidden="true" />
          </button>
        </header>

        {groupMembers?.length > 0 && (
          <section className="mb-5" aria-labelledby="hosting-members">
            <h3 id="hosting-members" className="mb-2 text-sm font-semibold">{copy.groupMembers}</h3>
            <ul className="flex flex-wrap gap-1.5">
              {groupMembers.map((member) => (
                <li key={member.id} className="accent-soft rounded-lg px-2.5 py-1 text-xs leading-relaxed">
                  {member.name}
                </li>
              ))}
            </ul>
          </section>
        )}

        <ul className="grid gap-2.5" aria-live="polite">
          {ideas.map((meal) => (
            <li key={meal.id} className="meal-card rounded-2xl border p-3.5 sm:p-4">
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
                <h3 className="text-sm font-semibold leading-relaxed sm:text-base">{meal.name}</h3>
                <span className="accent-soft inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold">
                  <Clock size={13} aria-hidden="true" />
                  {copy.minutes(formatNumber(meal.minutes, language))}
                </span>
              </div>
              <p className="muted mt-1 text-sm leading-relaxed">{meal.description}</p>
            </li>
          ))}
        </ul>
        {ideas.length === 0 && <p className="muted text-sm">{copy.noMeals}</p>}

        <footer className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {householdSize && (
            <span className="muted text-sm">{copy.servings(formatNumber(householdSize, language), householdSize)}</span>
          )}
          {mealBatchCount > 1 && (
            <button
              type="button"
              className="primary-control ml-auto inline-flex min-h-10 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold"
              onClick={() => setBatch((current) => (current + 1) % mealBatchCount)}
            >
              <RefreshCw size={15} aria-hidden="true" />
              {copy.newIdeas}
            </button>
          )}
        </footer>
      </div>
    </dialog>
  );
}
