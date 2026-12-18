const translations = {
    // Общие фразы
    common: {
        ru: {
            siteTitle: "Кулинарные заметки",
            backToRecipes: "Вернуться к рецептам",
            footer: "Кулинарные заметки",
            footerNote: "С любовью к вкусной еде ❤️"
        },
        en: {
            siteTitle: "Cooking Notes",
            backToRecipes: "Back to recipes",
            footer: "Cooking Notes",
            footerNote: "With love for delicious food ❤️"
        }
    },
    
    // Категории
    categories: {
        ru: [
            "Завтраки", "Закуски", "Супы", 
            "Основные блюда", "Гарниры", "Десерты", "Кремы/Соусы"
        ],
        en: [
            "Breakfast", "Snacks", "Soups",
            "Main Courses", "Side Dishes", "Desserts", "Creams/Sauces", 
        ]
    },
    
    // Рецепты (для главной страницы)
    recipes: {
        // Завтраки
        "Американские оладьи": {
            ru: "Американские оладьи",
            en: "American Pancakes"
        },
        "Блины": {  
            ru: "Блины",
            en: "Russian Crepes"
        },
        "Вафли с ветчиной и сыром": {  
            ru: "Вафли с ветчиной и сыром",
            en: "Ham&Cheese Waffles"
            },
        "Мягкие вафли": {  
            ru: "Мягкие вафли",
            en: "Soft Waffles"
        },
        "Овсянка": {
            ru: "Овсянка",
            en: "Oat Porridge"
        },
        "Творожная запеканка": {  
            ru: "Творожная запеканка",
            en: "Сottage Cheese Casserole"
        },
        "Яйца с сосиской и томатами": {
            ru: "Яйца с сосиской и томатами",
            en: "Eggs with Sausage and Tomatoes"
        },
        // Закуска
        "Весенний салат": {  
            ru: "Весенний салат",
            en: "Spring Salad"
        },
        "Греческий салат": {  
            ru: "Греческий салат",
            en: "Greek Salad"
        },
        "Жареные кабачки": {
            ru: "Жареные кабачки",
            en: "Fried Zucchini"
        },
        "Зеленый салат с йогуртовым соусом": {  
            ru: "Зеленый салат с йогуртовым соусом",
            en: "Green Salad with Yogurt Dressing"
        },
        "Маринованные грибы": {  
            ru: "Маринованные грибы",
            en: "Marinated Mushrooms"
        },
        "Маринованные огурцы": {  
            ru: "Маринованные огурцы",
            en: "Marinated Cucumbers"
        },
        "Оливье": {  
            ru: "Оливье",
            en: "Russian Salad"
        },
        "Печеные перцы с фетой": {  
            ru: "Печеные перцы с фетой",
            en: "Backed Peppers with Feta"
        },
        "Пирожки с мясом": {  
            ru: "Пирожки с мясом",
            en: "Pirogi with Meat"
        },
        "Салат из капусты с морковью": {  
            ru: "Салат из капусты с морковью",
            en: "Cabbage and Carrot Salad"
        },
        "Салат со свеклой и фетой": {  
            ru: "Салат со свеклой и фетой",
            en: "Beetroot and Feta Salad"
        },
        "Салатные листья с бальзамиком": {  
            ru: "Салатные листья с бальзамиком",
            en: "Salad Leaves with Balsamic Dressing"
        }, 
        "Чесночные сухарики": {  
            ru: "Чесночные сухарики",
            en: "Garlic Croutons"
        },
        // Супы
        "Бульон куриный": {  
            ru: "Бульон куриный",
            en: "Chicken Broth"
        },
        "Крем-суп из тыквы": {  
            ru: "Крем-суп из тыквы",
            en: "Сreamy Pumpkin Soup"
        },
        "Крем-суп из шампиньонов": {  
            ru: "Крем-суп из шампиньонов",
            en: "Creamy Mushroom Soup"
        },
        // Основные блюда
        "Жаркое из свинины": {  
            ru: "Жаркое из свинины",
            en: "Pork Stew with Potatoes"
        },
        "Курица в сливочно-горчичном соусе": {  
            ru: "Курица в сливочно-горчичном соусе",
            en: "Chicken in Creamy Mustard Sauce"
        },
        "Куриные котлеты": {  
            ru: "Куриные котлеты",
            en: "Chicken Meatballs"
        },
        "Куриные крылышки в соево-томатном маринаде": {  
            ru: "Куриные крылышки в соево-томатном маринаде",
            en: "Chicken Wings in Soy-Tomato Marinade"
        },
        "Курица карри": {  
            ru: "Курица карри",
            en: "Chicken Curry"
        },
        "Курица по-азиатски": {  
            ru: "Курица по-азиатски",
            en: "Asian Chicken"
        },
        "Курица с брокколи в сливочном соусе": {  
            ru: "Курица с брокколи в сливочном соусе",
            en: "Chicken with Broccoli in Cream Sauce"
        },
        "Курица с грибами в сливочном соусе": {  
            ru: "Курица с грибами в сливочном соусе",
            en: "Chicken with Mashrooms in Cream Sauce"
        },
        "Лазанья": {  
            ru: "Лазанья",
            en: "Lasagna"
        },
        "Орзо с греческой колбаской": {  
            ru: "Орзо с греческой колбаской",
            en: "Orzo with Greek Sausage"
        },
        "Паста карбонара": {  
            ru: "Паста карбонара",
            en: "Pasta Carbonara"
        },
        "Паста с курицей и шпинатом": {  
            ru: "Паста с курицей и шпинатом",
            en: "Chicken and Spinach Pasta"
        },
        "Пельмени": {  
            ru: "Пельмени",
            en: "Pelmeni"
        },
        "Тушеная говядина": {  
            ru: "Тушеная говядина",
            en: "Pot Roast Beef"
        },
        "Фаршированный перец": {  
            ru: "Фаршированный перец",
            en: "Stuffed Pepper"
        },
        // Гарниры
        "Гречка": {  
            ru: "Гречка",
            en: "Buckwheat"
        },
        "Картофельное пюре": {  
            ru: "Картофельное пюре",
            en: "Potato puree"
        },
        // Десерты
        "Банановый хлеб": {  
            ru: "Банановый хлеб",
            en: "Banana Bread"
        },
        "Безе": {  
            ru: "Безе",
            en: "Meringue"
        },
        "Блинный торт": {  
            ru: "Блинный торт",
            en: "Pancake Cake"
        },
        "Бриошь": {  
            ru: "Бриошь",
            en: "Brioche"
        },
        "Грейпфрутовое желе": {  
            ru: "Грейпфрутовое желе",
            en: "Grapefruit Jelly"
        },
        "Грейпфрутовый торт": {  
            ru: "Грейпфрутовый торт",
            en: "Grapefruit Cake"
        },
        "Капекейки с клубничной начинкой и крем-чизом": {  
            ru: "Капекейки с клубничной начинкой и крем-чизом",
            en: "Cupcakes with Strawberry Filling and Cream Cheese Frosting"
        },
        "Московская плюшка": {  
            ru: "Московская плюшка",
            en: "Moscow Style Sugar Bun"
        },
        "Наполеон с малиновым джемом в стаканчике": {  
            ru: "Наполеон с малиновым джемом в стаканчике",
            en: "Napoleon with Raspberry Jam in a Cup"
        },
        "Панна-котта c клубничным джемом": {  
                ru: "Панна-котта c клубничным джемом",
                en: "Panna Cotta with Strawberry Jam"
        },
        "Пасха": {  
            ru: "Пасха",
            en: "Russian Easter Paskha"
        },
        "Пирог со сливой": {  
            ru: "Пирог со сливой",
            en: "Plum Cake"
        },
        "Профитроли с заварным кремом": {  
            ru: "Профитроли с заварным кремом",
            en: "Profiteroles with custard cream"
        },
        "Торт Наполеон": {  
            ru: "Торт Наполеон",
            en: "Napoleon Cake"
        },
        // Кремы/соусы
        "Винегретная заправка": {  
            ru: "Винегретная заправка",
            en: "Vinaigrette Dressing"
        },
        "Йогуртовая заправка": {  
            ru: "Йогуртовая заправка",
            en: "Jogurt Dressing"
        },
        "Заварной крем": {  
            ru: "Заварной крем",
            en: "Сustard Sauce"
        },
        "Малиновый курд": {  
            ru: "Малиновый курд",
            en: "Raspberry Curd"
        },
        "Соус Болонезе": {  
            ru: "Соус Болонезе",
            en: "Sauce Bolognese"
        },
    },
    
    // Время и порции
    recipeMeta: {
        ru: {
            time: "мин",
            active: "активных",
            servings: "порций"
        },
        en: {
            time: "minutes",
            active: "active time", 
            servings: "servings"
        }
    },
    
    // Секции страницы
    sections: {
        ru: {
            ingredients: "Ингредиенты",
            instructions: "Способ приготовления",
            tip: "Совет"
        },
        en: {
            ingredients: "Ingredients",
            instructions: "Instructions",
            tip: "Tip"
        }
    },
    // =================================

    // Детали рецептов (для страниц рецептов)
    recipeDetails: {
        "breakfast_american_style_pancakes": {
            ru: {
                title: "Американские оладьи",
                meta: {
                    time: "45 минут",
                    servings: "3-4 порции"
                },
                ingredients: [
                    "330 мл теплого кефира",
                    "200 г муки",
                    "1 яйцо",
                    "1,5 ст.л. сахара",
                    "2 ст.л. подсолнечного масла",
                    "1 ч.л. разрыхлителя",
                    "1/2 ч.л. соды",
                    "1/3 ч.л. соли"
                ],
                instructions: [
                    "Смешайте кефир, яйцо, сахар и масло до однородной консистенции.",
                    "В отдельной миске соедините муку, разрыхлитель, соду и соль.",
                    "Добавьте сухие ингредиенты к кефирной смеси и быстро перемешайте. Небольшие комочки допустимы.",
                    "Не перемешивая повторно, переложите тесто в кондитерский мешок или оставьте в миске на 15-30 минут.",
                    "Хорошо разогрейте сковороду и выпекайте на среднем огне на сухой поверхности, не накрывая крышкой."
                ],
                note: "Оладья удобно высаживать кондитерским мешком, так они получаются круглые и одного размера."
            },
            en: {
                title: "American Pancakes",
                meta: {
                    time: "45 minutes",
                    servings: "Serves 3-4"
                },
                ingredients: [
                    "330 ml warm kefir",
                    "200 g all-purpose flour",
                    "1 egg",
                    "1 1/2 tbsp sugar",
                    "2 tbsp sunflower oil",
                    "1 tsp baking powder",
                    "1/2 tsp baking soda",
                    "1/3 tsp salt"
                ],
                instructions: [
                    "Whisk together the warm kefir, egg, sugar, and oil until smooth.",
                    "In a separate bowl, combine the flour, baking powder, baking soda, and salt.",
                    "Add the dry ingredients to the kefir mixture and stir briefly until just combined. A few small lumps are perfectly fine.",
                    "Without stirring again, transfer the batter to a piping bag or leave it in the bowl to rest for 15-30 minutes.",
                    "Heat a pan well and cook over medium heat on a dry surface, uncovered, until golden and cooked through."
                ],
                note: "Using a piping bag makes it easier to form evenly sized, perfectly round pancakes."
            }
        },
        "breakfast_bliny":  {
            ru: {
                title: "Блины",
                meta:  {
                    time: "90 мин",
                    servings: "~10 блинчиков"
                  },
                ingredients: [
                "2 яйца", 
                "40 г сахара", 
                "300 мл молока", 
                "125 г муки", 
                "90 мл кипятка",
                "2 ст.л. растительного масла", 
                "Щепотка соли", 
                "Подсолнечное масло, чтобы периодически смазывать сковородку", 
                "Сливочное масло, чтобы смазавать готовый блин", 

                ],
                instructions: [
                "Взбейте яйца с сахаром и солью, добавьте половину молока.", 
                "Постепенно всыпьте муку, тщательно перемешивая.", 
                "Влейте оставшееся молоко.", 
                "Затем, помешивая массу, тонкой струйкой влейте крутой кипяток, добавьте масло, перемешайте и оставьте тесто на 20-30 минут.", 
                "Выпекайте блины на среднем огне, смазав сковороду растительным маслом.", 
                "Переворачивайте блины силиконовой лопаткой.", 
                "Готовые блины смазывайте сливочным маслом и складывайте стопкой, накрыв полотенцем.", 

                ],
                note: "Время готовки можно значительно сократить, если жарить блинчике на двух или трех сковородках."
             },
            en: {
                title: "Russian Crepes",
                meta:  {
                    time: "90 min",
                    servings: "~10 crepes"
                  },
                ingredients: [
                "2 eggs", 
                "40 g sugar", 
                "300 ml milk", 
                "125 g flour", 
                "90 ml boiling water",
                "2 tbsp vegetable oil", 
                "A pinch of salt", 
                "Sunflower oil, for greasing the pan as needed", 
                "Butter, for brushing the finished pancakes", 

                ],
                instructions: [
                "Whisk the eggs with the sugar and salt, then add half of the milk.", 
                "Gradually sift in the flour, mixing thoroughly to achieve a smooth batter.", 
                "Pour in the remaining milk.", 
                "Slowly stream in the freshly boiled water, stirring constantly, add oil, mix and then let the batter rest for 20–30 minutes.", 
                "Cook the pancakes over medium heat, lightly greasing the pan with vegetable oil.", 
                "Flip the pancakes using a silicone spatula.", 
                "Brush the finished pancakes with butter and stack them, covering with a towel to keep warm.", 

                ],
                note: "Cooking time can be significantly reduced by using two or three pans simultaneously."
             }
        },
        "breakfast_waffles_ham_cheese":  {
            ru: {
                title: "Вафли с ветчиной и сыром",
                meta:  {
                    time: "40 мин",
                    servings: "6 вафель"
                  },
                ingredients: [
                "1 яйцо", 
"150 мл молока", 
"30 г сливочного масла (растопленного)", 
"120 г муки", 
"2 г разрыхлителя", 
"Щепотка соли", 
"Щепотка сахара", 
"100 г ветчины", 
"100 г сыра (твердого или полутвердого)", 

                ],
                instructions: [
                "Ветчину нарежьте мелким кубиком, сыр натрите на крупной терке.", 
"Смешайте яйцо с молоком, солью и сахаром, добавьте остывшее растопленное сливочное масло и перемешайте.", 
"Всыпьте муку с разрыхлителем и перемешайте до однородности.", 
"Добавьте в тесто ветчину и сыр, аккуратно перемешайте.", 
"Разогрейте вафельницу. Выложите тесто, не заполняя форму до краев.", 
"Выпекайте ~4-5 минут, до золотистого цвета и готовности (время зависит от вашей вафельницы).", 

                ],
                note: "Готовые вафли подавайте горячими, при желании складывайте стопкой под крышкой, чтобы они оставались мягкими."
             },
            en: {
                title: "Ham&Cheese Waffles",
                meta:  {
                    time: "40 minutes",
                    servings: "6 Waffles"
                  },
                ingredients: [
                "1 egg", 
"150 ml milk", 
"30 g butter, melted", 
"120 g all-purpose flour", 
"2 g baking powder", 
"A pinch of salt", 
"A pinch of sugar", 
"100 g ham", 
"100 g cheese (hard or semi-hard)", 

                ],
                instructions: [
                "Dice the ham and grate the cheese using a coarse grater.", 
"Whisk the egg with the milk, salt, and sugar. Add the cooled melted butter and mix well.", 
"Add the flour and baking powder and mix until smooth.", 
"Fold the ham and grated cheese into the batter.", 
"Preheat the waffle maker. Spoon the batter into the waffle maker, leaving a little room around the edges.", 
"Cook for about 4–5 minutes, until the waffles are golden brown and cooked through. Cooking time may vary depending on your waffle maker.", 

                ],
                note: "Serve the waffles hot. To keep them soft, stack them and cover with a lid if desired."
             }
        },
        "breakfast_soft_waffles":  {
            ru: {
                title: "Мягкие вафли",
                meta:  {
                    time: "50 мин",
                    servings: "8 вафель"
                  },
                ingredients: [
                "2 яйца", 
                "50 г сахара", 
"250 мл молока", 
"100 г сливочного масла (растопленного)", 
"250 г муки", 
"1 ч.л. разрыхлителя", 
"Ванилин - по вкусу", 
"Щепотка соли", 

                ],
                instructions: [
                "Чуть нагрейте молоко и растопите сливочное масло. Эти ингредиенты должны быть теплые, не горячие.", 
"В миске взбейте яйца с сахаром и ванилином.", 
"В отдельной миске просейте муку с разрыхлителем и добавьте соль.", 
"В миску с яичной смесью добавьте половину молока и взбейте до однородности.", 
"Затем всыпьте сухие ингредиенты и перемешайте, чтобы не было комочков.", 
"Постепенно добавляйте молоко в тесто - оно должно быть как густая сметана, стекать с венчика медленно.", 
"Дайте тесту отдохнуть 10-15 минут. Затем выпекайте вафли ~4 минуты, до золотистого цвета и готовности (время зависит от вашей вафельницы). ", 

                ],
                note: ""
             },
            en: {
                title: "Soft waffles",
                meta:  {
                    time: "50 minutes",
                    servings: "8 Waffles"
                  },
                ingredients: [
                "2 eggs", 
                "50 g sugar",
"250 ml milk", 
"100 g butter (melted)", 
"250 g flour", 
"1 tsp baking powder", 
"Vanilla to taste", 
"A pinch of salt", 

                ],
                instructions: [
                "Gently warm the milk and melt the butter. These ingredients should be warm, not hot.", 
"In a bowl, whisk the eggs with the sugar and vanilla.", 
"In a separate bowl, sift the flour with the baking powder and add the salt.", 
"Add half of the milk to the egg mixture and whisk until smooth.", 
"Then add the dry ingredients and mix until there are no lumps.", 
"Gradually add the remaining milk to the batter - it should be the consistency of thick sour cream, running slowly off the whisk.", 
"Let the batter rest for 10-15 minutes. Then bake the waffles for ~4 minutes, until golden and cooked through (time depends on your waffle maker).", 

                ],
                note: ""
             }
        },
        "breakfast_oat_porridge": {
            ru: {
                title: "Овсянка",
                meta: {
                    time: "15 минут",
                    servings: "1 порция"
                },
                ingredients: [
                    "60 г овсянки",
                    "280 г воды",
                    "145 г молока",
                    "5 г сливочного масла",
                    "Щепотка соли",
                    "Подсластители по вкусу (необязательно)"
                ],
                instructions: [
                    "На 1/3 стакана овсяных хлопьев возьмите 2/3 стакана воды и 1/3 стакана молока.",
                    "Доведите воду с молоком до кипения. Чтобы ускорить процесс, можно использовать заранее вскипяченную воду.",
                    "Добавьте овсяные хлопья, уменьшите огонь до среднего и варите, регулярно помешивая. По мере загустения перемешивайте чаще.",
                    "В конце приготовления добавьте соль, подсластитель и масло, аккуратно перемешайте.",
                    "Снимите кастрюлю с плиты и накройте крышкой.",
                    "Перед подачей дайте каше настояться 5 минут.",
                ],
                note: "Сгущенка дает более нежную сладость по сравнению с сахаром. Также можно добавлять разные виды курдов или джемов."
            },
            en: {
                title: "Oat Porridge",
                meta: {
                    time: "15 minutes",
                    servings: "Serves 1"
                },
                ingredients: [
                    "60 g rolled oats",
                    "280 g water",
                    "145 g milk",
                    "5 g butter",
                    "A pinch of salt",
                    "Sweetener to taste (optional)"
                ],
                instructions: [
                    "For every 1/3 cup of oats, use 2/3 cup of water and 1/3 cup of milk.",
                    "Bring the water and milk to a boil. To speed up the process, you can use pre-boiled water.",
                    "Add the oats, reduce the heat to medium, and cook while stirring regularly. Stir more frequently as the porridge thickens.",
                    "Toward the end of cooking, add the salt, sweetener, and butter, and stir gently to combine.",
                    "Remove the saucepan from the heat and cover with lid.",
                    "Let the porridge rest for 5 minutes before serving."
                ],
                
                note: "Sweetened condensed milk provides a softer, more delicate sweetness than sugar. You can also serve the porridge with different types of curds or jams."
            }
        },
        "breakfast_cottage_cheese_casserole":  {
            ru: {
                title: "Творожная запеканка",
                meta:  {
                    time: "55 мин",
                    servings: "2-4 порции"
                  },
                ingredients: [
                "360-400 г 9% творога (2 упаковки)", 
                "50 г сметаны", 
                "2 яйца", 
                "50 г муки", 
                "3 ст.л. сахара", 
                "1-2 г ванилина", 
                "Щепотка соли", 
                "Ягоды свежие или замороженные, по желанию", 

                ],
                instructions: [
                "Разогрейте духовку до 180°C.", 
                "В миске смешайте все ингредиенты. Если творог с крупинками, пробейте погружным блендером до однородности.", 
                "Перед выпеканием можете добавить ягоды в творожную массу - сверху или внутрь теста.", 
                "Застелите форму для запекания бумагой для выпечки и перелейте творожную массу.", 
                "Поставьте форму в духовку на 40-45 минут до образования золотой корочки.", 

                ],
                note: "Запеканку можно приготовить с вечера, а перед подачей только немного разогреть."
             },
            en: {
                title: "Сottage Cheese Casserole",
                meta:  {
                    time: "55 minutes",
                    servings: "Serves 2-4"
                  },
                ingredients: [
                "360–400 g 9% cottage cheese (2 packs)", 
                "50 g sour cream", 
                "2 eggs", 
                "50 g flour", 
                "3 tbsp sugar", 
                "1–2 g vanillin", 
                "A pinch of salt", 
                "Fresh or frozen berries, optional", 

                ],
                instructions: [
                "Preheat the oven to 180°C.", 
                "In a bowl, combine all the ingredients. If the cottage cheese is grainy, blend with an immersion blender until smooth.", 
                "Before baking, you may add berries to the mixture — either folded into the batter or placed on top.", 
                "Line a baking dish with parchment paper and pour in the cottage cheese mixture.", 
                "Bake for 40–45 minutes, until a golden crust forms.", 

                ],
                note: "The casserole can be prepared in the evening and gently reheated before serving."
             }
        },
        "breakfast_eggs_sausage_tomato": {
            ru: {
                title: "Яйца с сосиской и томатами",
                meta: {
                    time: "10 минут",
                    servings: "1 порция"
                },
                ingredients: [
                    "2 яйца",
                    "1 сосиска",
                    "1 небольшой помидор",
                    "Соль, перец, копченая паприка по вкусу"
                ],
                instructions: [
                    "Нарежьте сосиску и помидор.",
                    "На небольшом огне сначала обжарьте сосиску, затем добавьте помидор и готовьте еще 1–2 минуты.",
                    "В миске взбейте яйца, добавьте специи по вкусу.",
                    "Вылейте яичную смесь в сковороду и готовьте на медленном огне, периодически помешивая, до полной готовности."
                ],
                note: "В целом, в яйца можете добавить все, что залежалоь в холодильнике, например, сыр или зелень."
            },
            en: {
                title: "Eggs with Sausage and Tomatoes",
                meta: {
                    time: "10 minutes",
                    servings: "Serves 1"
                },
                ingredients: [
                    "2 eggs",
                    "1 sausage",
                    "1 small tomato",
                    "Salt, black pepper, and smoked paprika to taste"
                ],
                instructions: [
                    "Slice the sausage and the tomato.",
                    "In a pan over low heat, cook the sausage first, then add the tomato and sauté for another 1–2 minutes.",
                    "In a bowl, whisk the eggs and season with salt, pepper, and smoked paprika.",
                    "Pour the egg mixture into the pan and cook over low heat, stirring occasionally, until fully set."
                ],
                note: "Feel free to add anything you have on hand — grated cheese, fresh herbs, or leftover vegetables work especially well."
            }
        },
        "snacks_spring_salad":  {
            ru: {
                title: "Весенний салат",
                meta:  {
                    time: "10 мин",
                    servings: "3-4 порции"
                  },
                ingredients: [
                "150 г огурцов", 
"125 г редиса", 
"50 г греческого йогурта", 
"1 пучок укропа", 
"Соль - по вкусу", 

                ],
                instructions: [
                "Нарежьте огурцы и редис колечками, нашинкуйте укроп.", 
"Соедините все ингредиенты в миске и перемешайте.", 

                ],
                note: ""
             },
            en: {
                title: "Spring Salad",
                meta:  {
                    time: "10 minutes",
                    servings: "Serves 3-4"
                  },
                ingredients: [
                "150 g cucumbers", 
"125 g radishes", 
"50 g Greek yogurt", 
"1 bunch of dill", 
"Salt to taste", 

                ],
                instructions: [
                "Slice the cucumbers and radishes into rounds. Finely chop the dill.", 
"Combine all the ingredients in a bowl and mix well.", 

                ],
                note: ""
             }
        },
        "snacks_green_salad_with_balsamic":  {
            ru: {
                title: "Салатные листья с бальзамиком",
                meta:  {
                    time: "5 мин",
                    servings: "2 порции"
                  },
                ingredients: [
                    "100 г зеленого салата", 
                    "5 г оливкового масла", 
                    "5 г бальзамического крема", 

                ],
                instructions: [
                    "Выложите зеленые листья в миску.", 
                    "Добавьте оливковое масло и бальзамический крем, перемешайте.", 

                ],
                note: "Можно сбрызнуть капелькой лимона для кокетства."
             },
            en: {
                title: "Salad Leaves with Balsamic Dressing",
                meta:  {
                    time: "5 minutes",
                    servings: "Serves 2"
                  },
                ingredients: [
                "100 g green salad", 
                "5 g olive oil", 
                "5 g balsamic cream", 

                ],
                instructions: [
                "Place the green leaves in a bowl.", 
                "Add the olive oil and balsamic cream, and mix gently.", 

                ],
                note: "You can spritz a little lemon for a touch of flair."
             }
        },
        "snacks_greek_salad":  {
                        ru: {
                            title: "Греческий салат",
                            meta:  {
                                time: "10 мин",
                                servings: "2 порции"
                            },
                            ingredients: [
                            "2 средних огурца", 
                            "1 помидор", 
                            "1 перец Рамиро (не болгарский)", 
                            "1/2 средней красной луковицы", 
                            "50 г феты", 
                            "2 столовые ложки оливкового масла", 
                            "Соль, орегано по вкусу", 

                            ],
                            instructions: [
                            "Нарежьте все овощи и смешайте их в миске, добавьте соль и орегано.", 
                            "Выложите целый кусок феты сверху овощей и полейте оливковым маслом.", 
                            "Разломайте фету прямо в миске ложкой.", 

                            ],
                            note: "Огурец обязательно очистить от кожуры, а фету ни в коем случае не нарезать заранее. Можете добавить 50 г оливок Каламата."
                        },
                        en: {
                            title: "Greek Salad",
                            meta:  {
                                time: "10 minutes",
                                servings: "Serves 2"
                            },
                            ingredients: [
                            "2 medium cucumbers", 
                            "1 tomato", 
                            "1 sweet pepper (not bell pepper)", 
                            "1/2 medium red onion", 
                            "50 g feta cheese", 
                            "2 tablespoons olive oil", 
                            "Salt and oregano to taste", 

                            ],
                            instructions: [
                            "Chop all the vegetables and combine them in a bowl. Add salt and oregano to taste.", 
                            "Place a whole piece of feta on top of the vegetables and drizzle with olive oil.", 
                            "Break the feta directly in the bowl using a spoon.", 

                            ],
                            note: "Be sure to peel the cucumbers, and do not cut the feta in advance. You can also add 50 g of Kalamata olives."
                        }
        },
        "snacks_fried_zucchini":  {
            ru: {
                title: "Жареные кабачки",
                meta:  {
                    time: "20 мин",
                    servings: "2-4 порции"
                  },
                ingredients: [
                "1 средний кабачок", 
                "Подсолнечное масло - для жарки", 

                ],
                instructions: [
                "Очистите кабачок от кожуры и нарежьте тонкими кружочками.", 
                "Разогрейте сковороду и добавьте небольшое количество подсолнечного масла.", 
                "Выложите кабачок в один слой.", 
                "Обжаривайте без крышки с обеих сторон до золотистой корочки.", 

                ],
                note: "Удобнее переворачивать кружочки двумя лопатками: поддевать мягкой силиконовой и придерживать более плотной."
             },
            en: {
                title: "Fried Zucchini",
                meta:  {
                    time: "20 min",
                    servings: "Serves 2-4"
                  },
                ingredients: [
                "1 medium courgette", 
                "Мegetable oil - for frying", 

                ],
                instructions: [
                "Peel the courgette and slice it into thin rounds.", 
                "Heat a frying pan and add a small amount of sunflower oil.", 
                "Arrange the courgette slices in a single layer.", 
                "Fry uncovered on both sides until golden.", 

                ],
                note: "It is easier to turn the slices using two spatulas: lift with a soft silicone one and steady with a firmer spatula."
             }
        },
        "snacks_salad_with_yogurt_dressing":  {
            ru: {
                title: "Зеленый салат с йогуртовым соусом",
                meta:  {
                    time: "7 мин",
                    servings: "2 порции"
                  },
                ingredients: [
                "150 г зеленых листьев (по выбору)", 
                "100 г греческого йогурта", 
                "1 зубчик чеснока", 
                "Небольшой пучок укропа", 
                "Соль, сахар, по вкусу", 

                ],
                instructions: [
                "Промойте, обсушите и нарежьте салатные листья.", 
                "Измельчите укроп, натрите чеснок, добавьте йогурт, соль и сахар по вкусу, перемешайте.", 
                "Заправку для салата добавьте прямо перед подачей на стол.", 

                ],
                note: "Если за столом присутствуют люди с разными предпочтениями по чесноку в соусе, подавайте соус отдельно."
             },
            en: {
                title: "Green Salad with Yogurt Dressing",
                meta:  {
                    time: "7 minutes",
                    servings: "Serves 2"
                  },
                ingredients: [
                "150 g green leaves (of your choice)", 
                "100 g Greek yogurt", 
                "1 clove of garlic", 
                "A small bunch of dill", 
                "Salt and sugar, to taste", 

                ],
                instructions: [
                "Rinse, dry, and slice the salad leaves.", 
                "Finely chop the dill, grate the garlic, then add the yogurt, salt, and sugar to taste; mix well.", 
                "The dressing should be added to the salad immediately before serving.", 

                ],
                note: "If your guests have different preferences regarding garlic in the dressing, serve the sauce separately."
             }
        },
        "snacks_marinated_mashrooms":  {
            ru: {
                title: "Маринованные грибы",
                meta:  {
                    time: "60 мин",
                    servings: "4-6 порций"
                  },
                ingredients: [
                "500 г шампиньонов", 
                "1 болгарский перец", 
                "1 небольшой красный лук", 
                "3 зубчика чеснока", 
                "1 пучок петрушки", 
                "50 г соевого соуса", 
                "1/2 ст. л. сахара", 
                "1 ст. л. зернистой горчицы", 
                "1 ст. л. растительного масла", 
                "1 ч. л. лимонного сока", 
                "1/2 ч. л. соли", 

                ],
                instructions: [
                "Тщательно вымойте шампиньоны. Если грибы крупные, разрежьте их на четвертинки.", 
                "Поместите шампиньоны в кастрюлю, залейте водой, доведите до кипения и варите в течение 10 минут.", 
                "Тем временем нарежьте лук полукольцами, чеснок и болгарский перец нарежьте тонкими полосками.", 
                "Разложите сваренные шампиньоны на ровной поверхности, чтобы они быстрее остыли.", 
                "После полного остывания добавьте к грибам нарезанные овощи, растительное масло, зернистую горчицу, лимонный сок, соевый соус, соль и сахар.", 
                "Переложите все в банку, закройте крышкой и оставьте мариноваться в холодильнике.", 

                ],
                note: "Грибы уже будут вкусные через час, но через 12-24 часа их вкус станет более нежным."
             },
            en: {
                title: "Marinated Mushrooms",
                meta:  {
                    time: "60 minutes",
                    servings: "Serves 4-6"
                  },
                ingredients: [
                "500 g button mushrooms", 
                "1 bell pepper", 
                "1 small red onion", 
                "3 cloves of garlic", 
                "1 bunch of parsley", 
                "50 g soy sauce", 
                "1/2 tbsp sugar", 
                "1 tbsp wholegrain mustard", 
                "1 tbsp vegetable oil", 
                "1 tsp lemon juice", 
                "1/2 tsp salt", 

                ],
                instructions: [
                "Wash the mushrooms thoroughly. If they are large, cut them into quarters.", 
                "Place the mushrooms in a saucepan, cover with water, bring to a boil, and cook for 10 minutes.", 
                "Meanwhile, finely chop the garlic and onion, and slice the bell pepper into thin strips.", 
                "Spread the cooked mushrooms out on a flat surface to cool more quickly.", 
                "Once completely cooled (about 10-15 minutes), add the chopped vegetables, vegetable oil, wholegrain mustard, lemon juice, soy sauce, salt, and sugar.", 
                "Transfer everything to a jar, seal with a lid, and leave to marinate in the refrigerator.", 

                ],
                note: "The mushrooms are ready after one hour, but after 12-24 hours their flavour becomes more delicate."
             }
        },
        "snacks_semi_salted_cucumbers":  {
            ru: {
                title: "Маринованные огурцы",
                meta:  {
                    time: "65 мин",
                    servings: "2 порции"
                  },
                ingredients: [
                "2 свежих огурца", 
                "1 небольшой пучок укропа", 
                "1 зубчик чеснока", 
                "Соль, сахар, по вкусу", 

                ],
                instructions: [
                "Нарежьте огурец, натрите чеснок и измельчите укроп.", 
                "Соедините все ингредиенты в миске, добавьте соль и щепотку сахара, перемешайте.", 
                "Уберите в холодильник на 1 час.", 

                ],
                note: "Можете добавить дополнительные специи по вкусу, например, гвоздику."
             },
            en: {
                title: "Marinated Cucumbers",
                meta:  {
                    time: "65 minutes",
                    servings: "Serves 2"
                  },
                ingredients: [
                "2 fresh cucumbers", 
                "1 small bunch of dill", 
                "1 clove of garlic", 
                "Salt and sugar, to taste", 

                ],
                instructions: [
                "Slice the cucumbers, grate the garlic, and finely chop the dill.", 
                "Combine all the ingredients in a bowl, add salt and a pinch of sugar, and mix.", 
                "Refrigerate for 1 hour before serving.", 

                ],
                note: "You may add additional spices to taste, such as cloves."
             }
        },   
        "snaks_psita_pepperia_with_feta":  {
            ru: {
                title: "Печеные перцы с фетой",
                meta:  {
                    time: "40 мин",
                    servings: "2 порции"
                  },
                ingredients: [
                "2 крупных перца Рамиро", 
"50 г феты", 
"1/2 ч.л. оливкового масла", 
"1/2 ч.л. бальзамического уксуса", 

                ],
                instructions: [
                "Разрежьте перцы пополам, выложите на противень и запеките при температуре 200 °С около 15-20 минут до размягчения.", 
"Как только перцы станут мягкими, достаньте их из духовки, переложите в миску и плотно накройте тарелкой или пленкой на 10 минут (так кожица отойдет легче).", 
"Когда перцы остынут, снимите кожицу, при желании нарежьте или сразу выложите на тарелку.", 
"Полейте оливковым маслом и бальзамиком, сверху покрошите фету.", 

                ],
                note: ""
             },
            en: {
                title: "Backed Peppers with Feta",
                meta:  {
                    time: "40 minutes",
                    servings: "Serves 2"
                  },
                ingredients: [
                "2 large Florini peppers", 
"50 g feta cheese", 
"1/2 tsp olive oil", 
"1/2 tsp balsamic vinegar", 

                ],
                instructions: [
                "Cut the peppers in half, place them on a baking tray, and roast at 200°C for 15–20 minutes, until softened.", 
"Once the peppers are soft, remove them from the oven, transfer them to a bowl, and cover tightly with a plate or plastic wrap for 10 minutes. This will make the skins easier to peel.", 
"When the peppers have cooled, peel off the skins. Slice them if desired, or arrange the halves directly on a serving plate.", 
"Drizzle with the olive oil and balsamic vinegar, then crumble the feta over the top.", 

                ],
                note: ""
             }
        },
        "snaсks_pirogi_with_meat":  {
            ru: {
                title: "Пирожки с мясом",
                meta:  {
                    time: "300 мин",
                    servings: "6 порций"
                  },
                ingredients: [
                "Для теста:", 
                "500-600 г муки", 
                "80 г сливочного масла (растопленного)", 
                "2 средних яйца (одно пойдет в тесто, второе — для смазывания пирожков)", 
                "30 г сахара", 
                "8 г сухих дрожжей (или 25 г свежих)", 
                "8-10 г соли", 
                "1 ст.л. 15%-20% сливок", 
                "Для начинки:", 
                "400 г фарша (говядина+свинина)", 
                "1 средняя луковица", 
                "50 мл бульона или воды", 

                ],
                instructions: [
                "В теплом молоке растворите дрожжи, 10 г сахара и 30 г муки. Оставьте на 15 минут до образования шапочки.", 
                "В опару добавьте оставшийся сахар, одно яйцо и растопленное масло (не горячее). Перемешайте. Добавьте соль.", 
                "Постепенно введите муку. В зависимости от размера жидких продуктов и тексуры муки, может понадобиться и чуть меньше, чем 500 г муки. Замесите мягкое, эластичное тесто. Оно должно быть немного мягче, чем на пельмени, и не липнуть к рукам.", 
                "Переложите тесто в миску, слегка смазанную маслом, и смажьте его растительным маслом. Накройте миску пленкой или полотенцем. Убедитесь, что все окна закрыты и нет сквозняка, либо поставьте миску в духовку, нагретую до 30°C, на 1-1,5 часа. Затем обомните и оставьте еще на 40-60 мин. ", 
                "Обжарьте фарш на сковороде, пока мясо не изменит цвет, затем добавьте мелко нарезанный лук и потомите 3-4 минуты. Добавьте бульон или воду и оставьте начинку остывать.", 
                "Готовое тесто разделите на шарики (грамм по 50-60). Если позволяет время, выложите шарики на противень, застеленный бумагой для выпечки. Накройте пленкой и полотенцем и оставьте еще на 30-60 минут.", 
                "Разделите вес фарша на количество получившихся шариков.", 
                "Руками раскатайте тесто, не тонко, выложите начинку и тщательно защипните края. Уложите пирожки на противень, застеленный пергаментом, швом вниз. Оставляйте между ними расстояние 3-4 см, так как они сильно увеличатся.", 
                "Накройте противень с пирожками пленкой и полотенцев и оставьте в тепле на 30-40 минут. Пирожки должны заметно округлиться и стать пышными. Если поставить их в духовку сразу, они не поднимутся, а покроются коркой и треснут.", 
                "Взбейте второе яйцо с 1 ст. ложкой сливок. Осторожно смажьте пирожки этой смесью (старайтесь не примять тесто). Это даст красивую глянцевую корочку.", 
                "Разогрейте духовку до 180°C. Выпекайте 25-30 минут до золотистого цвета.", 
                "Готовые горячие пирожки сразу же смажьте кусочком сливочного масла. Накройте пленкой и полотенцем и дайте постоять 10 минут.", 

                ],
                note: "При работе с дрожжами все продукты должны быть не ниже комнатной температуры и не выше 40°C."
             },
            en: {
                title: "Pirogi with Meat",
                meta:  {
                    time: "300 minutes",
                    servings: "Serves 6"
                  },
                ingredients: [
                "For the dough:", 
                "500–600 g flour", 
                "80 g butter (melted)", 
                "2 medium eggs (one for the dough, the second for brushing the pies)", 
                "30 g sugar", 
                "8 g dry yeast (or 25 g fresh yeast)", 
                "8–10 g salt", 
                "1 tbsp 15–20% cream", 
                "For the filling:", 
                "400 g minced meat (beef and pork)", 
                "1 medium onion", 
                "50 ml broth or water", 

                ],
                instructions: [
                "Dissolve the yeast, 10 g of sugar, and 30 g of flour in warm milk. Leave for 15 minutes until a foamy cap forms.", 
                "Add the remaining sugar, one egg, and the melted butter (not hot) to the starter. Mix well and add the salt.", 
                "Gradually add the flour. Depending on the size of the eggs and the texture of the flour, you may need slightly less than 500 g. Knead a soft, elastic dough. It should be slightly softer than dumpling dough and should not stick to your hands.", 
                "Transfer the dough to a bowl lightly greased with oil and brush the dough with a little vegetable oil. Cover the bowl with plastic wrap or a towel. Make sure there are no drafts, or place the bowl in an oven warmed to 30°C for 1–1.5 hours. Then punch the dough down and let it rise again for another 40–60 minutes.", 
                "Sauté the minced meat in a pan and cook only until the meat changes color (do not fully cook it). Add the chopped onion, steam for 3-4 min and then add the broth or water and leave the filling to cool.", 
                "Divide the finished dough into balls of about 50–60 g each. If time allows, place them on a baking sheet lined with parchment paper, cover with plastic wrap and a towel, and leave for another 30–60 minutes.", 
                "Divide the filling evenly according to the number of dough balls.", 
                "Flatten each dough ball with your hands (do not roll too thin), place the filling inside, and carefully seal the edges. Place the pies seam-side down on a baking sheet lined with parchment paper, leaving 3–4 cm between them, as they will expand significantly.", 
                "Cover the tray with plastic wrap and a towel and leave in a warm place for 30–40 minutes. The pies should become noticeably puffed and rounded. If you bake them immediately, they will form a crust and crack instead of rising properly.", 
                "Beat the second egg with 1 tablespoon of cream. Gently brush the pies with this mixture (try not to press the dough). This will create a beautiful glossy crust.", 
                "Preheat the oven to 180°C. Bake for 25–30 minutes until golden brown.", 
                "As soon as the pies come out of the oven, brush them with a small piece of butter. Cover with plastic wrap and a towel and let them rest for 10 minutes.", 

                ],
                note: "When working with yeast, all ingredients should be at least room temperature but not hotter than 40°C."
             }
        },
        "salad_olivie":  {
            ru: {
                title: "Оливье",
                meta:  {
                    time: "120 мин",
                    servings: "8 порций"
                  },
                    ingredients: [
                    "400 г отварного мяса", 
    "350 г картофеля", 
    "150 гр моркови", 
    "2 яйца вкрутую", 
    "150 г соленых огурцов", 
    "150 г свежих огурцов", 
    "150 г горошка", 
    "100 гр репчатого лука",
    "200 г майонеза", 
    "Пучок укропа", 
    "Соль и черный перец по вкусу", 

                    ],
                    instructions: [
                    "Отварите кусок мяса около 50-60 минут в зависимости от размера куска. Отварите картофель и морковь в мундире до готовности, примерно 20-30 минут.", 
                    "Отдельно сварите яйца вкрутую: 10 минут после закипания.", 
                    "Полностью остудите все отваренные ингредиенты.", 
                    "Яйца очистите от скорлупы, а картофель и морковь от кожуры.", 
                    "Нарежьте картофель, морковь, яйца, мясо и огурцы небольшими кубиками размером около 0,5-1 сантиметра.", 
                    "Нарежьте лук кубиком 0,5-1 сантиметра и залейте кипятком на 30-60 секунд, затем лук промойте в холодной воде.",
                    "Переложите все нарезанные ингредиенты в большую миску. Добавьте зеленый горошек, предварительно слив с него жидкость.", 
                    "Посолите и поперчите салат по вкусу. Заправьте майонезом и тщательно перемешайте.", 

                ],
                note: "Добавляйте соль, перец и маойонез непосредственно перед подачей на стол."
             },
            en: {
                title: "Russian Salad",
                meta:  {
                    time: "120 minutes",
                    servings: "Serves 8"
                  },
                ingredients: [
                "400 g cooked meat", 
"350 g potatoes", 
"150 g carrots", 
"2 hard-boiled eggs", 
"150 g pickles", 
"150 g fresh cucumbers", 
"150 g peas", 
"100 g onion",
"200 g mayonnaise", 
"A bunch of dill", 
"Salt and black pepper to taste", 

                ],
                instructions: [
                "Boil the meat for about 50–60 minutes, depending on the size of the piece.", 
"Boil the potatoes and carrots in their skins until tender, about 20–30 minutes.", 
"Separately, boil the eggs until hard: about 10 minutes after the water starts boiling.", 
"Let all the cooked ingredients cool completely.", 
"Peel the eggs, potatoes and carrots.", 
"Dice potatoes, carrots, eggs, meat, and cucumbers, into small cubes about 0.5–1 cm in size.", 
"Cut the onion into 0.5–1 cm cubes and pour boiling water over it for 30–60 seconds, then rinse the onion in cold water.",
"Transfer all the chopped ingredients to a large bowl. Add the peas, after draining the liquid from the can.", 
"Season the salad with salt and pepper to taste. Dress with mayonnaise and mix well.", 

                ],
                note: "Add salt, pepper, and mayonnaise right before serving."
             }
        },
        "snaks_salad_carrot_cabbabege":  {
            ru: {
                title: "Салат из капусты с морковью",
                meta:  {
                    time: "7 мин",
                    servings: "2 порции"
                  },
                ingredients: [
                "150 г капусты", 
                "50 г моркови", 
                "5 мл растительного масла", 
                "Щепотка соли", 

                ],
                instructions: [
                "Мелко нашинкуйте капусту и слегка помните ее руками.", 
                "Натрите морковь на терке.", 
                "Объедините все в миске и хорошо перемешайте.", 

                ],
                note: "Можно добавить чуть-чуть сахара, если капуста горчит."
             },
            en: {
                title: "Cabbage and Carrot Salad",
                meta:  {
                    time: "7 min",
                    servings: "Serves 2"
                  },
                ingredients: [
                "150 g cabbage", 
                "50 g carrot", 
                "5 ml vegetable oil", 
                "A pinch of salt", 

                ],
                instructions: [
                "Finely shred the cabbage and gently squeeze it with your hands.", 
                "Grate the carrot.", 
                "Mix everything in a bowl and stir well.", 

                ],
                note: "You can add a little sugar if the cabbage tastes bitter."
             }
        },
        "snaks_feta_beet_salad":  {
            ru: {
                title: "Салат со свеклой и фетой",
                meta:  {
                    time: "10 мин",
                    servings: "3-4 порции"
                  },
                ingredients: [
                "250 г вареной свеклы (охлажденной)", 
"100 г феты", 
"100 г рукколы (или другого салатного листа по вкусу)", 
"1/2 красная луковица", 
"4 ст.л. уксуса (виноградного или яблочного)4 ч.л. оливкового масла", 
"3 ч.л. бальзамического соуса", 
"1 ч.л. меда", 
"1 ч.л. зернистой горчицы", 
"1 ч.л. лимоного сока", 
"1 зубчик чеснока", 
"Соль, перец - по вкусу", 

                ],
                instructions: [
                "Нарежьте красный лук полукольцами, переложите в тарелочку, залейте уксусом и водой в равных пропорциях и уберите в холодильник.", 
"Нарежьте кубиками свеклу и фету. Рукколу промойте и обсушите.", 
"Для соуса смешайте оливковое масло, бальзамический соус, мед, зернистую горчицу, сок лимона и выдавите чеснок. Перемешайте до образования однородной эмульсии. Добавьте соль и перец по вкусу.", 
"Соедините лук, свеклу, фету и рукколу в салатнике, аккуратно перемешайте.", 
"Вмешайте соус и подавайте.", 

                ],
                note: "Если лень заморачиваться, можно просто порезать фету, свеклу, добавить зелень, бальзамический соус и приправить солью и перцем."
             },
            en: {
                title: "Beetroot and Feta Salad",
                meta:  {
                    time: "10 minutes",
                    servings: "Serves 3-4"
                  },
                ingredients: [
                "250 g cooked beetroot, cooled", 
"100 g feta cheese", 
"100 g arugula (or other salad greens of your choice)", 
"1/2 red onion", 
"4 tbsp vinegar (red wine or apple cider)", 
"4 tsp olive oil", 
"3 tsp balsamic glaze", 
"1 tsp honey", 
"1 tsp wholegrain mustard", 
"1 tsp lemon juice", 
"1 garlic clove", 
"Salt and black pepper, to taste", 

                ],
                instructions: [
                "Thinly slice the red onion into half-moons. Place in a small bowl, cover with equal parts vinegar and water, and refrigerate.", 
"Dice the beetroot and feta. Rinse and pat the arugula dry.", 
"To make the dressing, combine the olive oil, balsamic glaze, honey, wholegrain mustard, lemon juice, and crushed garlic. Whisk until smooth and emulsified. Season with salt and black pepper to taste.", 
"Combine the onion, beetroot, feta, and arugula in a salad bowl. Toss gently.", 
"Pour over the dressing, toss lightly, and serve.", 

                ],
                note: "If you want to keep things simple, just chop the feta and beetroot, add the greens, drizzle with balsamic glaze, and season with salt and pepper."
             }
        },
        "snaks_garlic_croutons":  {
            ru: {
                title: "Чесночные сухарики",
                meta:  {
                    time: "15 мин",
                    servings: "2 порции"
                  },
                ingredients: [
                "40 г белого хлеба (4 ломтика)", 
                "4 головки чеснока", 
                "5 мл растительного масла", 
                "Щепотка соли", 

                ],
                instructions: [
                "Разогрейте духовку до 180°C.", 
                "Нарежьте хлеб небольшими кубиками. Я предпочитаю срезать корочки. Переложите нарезанный хлеб в миску.", 
                "В отдельной миске смешайте масло, измельченный чеснок и соль.", 
                "Залейте полученной смесью хлеб, накройте миску тарелкой и энергично встряхните, чтобы масло равномерно распределилось по всем кубикам.", 
                "Выложите хлеб на противень в один слой и запекайте 10–15 минут до золотистого цвета.",

                ],
                note: "В масло можете добавить все, с чем любите сухарики, например, сушеный орегано, базилик и даже тертый пармезан."
             },
            en: {
                title: "Garlic Croutons",
                meta:  {
                    time: "15 minutes",
                    servings: "Serves 2"
                  },
                ingredients: [
                "40 g white bread (4 slices)", 
                "4 cloves of garlic", 
                "5 ml vegetable oil", 
                "A pinch of salt", 

                ],
                instructions: [
                "Preheat the oven to 180°C.", 
                "Cut the bread into small cubes. If desired, remove the crusts. Transfer to a bowl.", 
                "In a separate bowl, combine the oil, finely grated garlic, and salt.", 
                "Pour the seasoned oil over the bread, cover the bowl with a plate, and shake gently to distribute evenly.", 
                "Spread the bread cubes in a single layer and bake for 10–15 minutes, until golden and crisp.", 

                ],
                note: "You may enrich the oil with your preferred seasonings, such as dried oregano, basil, or even finely grated Parmesan."
             }
        },
        "soup_chicken_broth":  {
            ru: {
                title: "Бульон куриный",
                meta:  {
                    time: "90 мин",
                    servings: "12 порций"
                  },
                ingredients: [
                "700-1000 г курицы (желательно с костью)", 
                "1 луковица", 
                "1 морковь", 
                "1 пучок укропа", 
                "5 горошков перца", 
                "Соль по вкусу", 

                ],
                instructions: [
                "Положите курицу в большую кастрюлю и залейте холодной водой.", 
                "Поставьте кастрюлю на максимальный огонь и доведите до кипения.", 
                "Снимите образовавшуюся пену шумовкой.", 
                "Добавьте соль, перец горошком, укроп, очищенную морковь и луковицу. Убавьте огонь так, чтобы суп слегка побулькивал.", 
                "Накройте кастрюлю крышкой и варите бульон 1–1,5 часа.", 
                "Когда бульон будет готов, выньте из него лук, морковь и зелень (если добавляли).", 
                "Достаньте курицу, дайте ей немного остыть и отделите мясо от костей. Нарежьте или разберите на волокна и верните в бульон (или храните отдельно, если суп варите впрок).", 
                "Если планируете добавить вермишель или картофель, отлейте нужное количество бульона в отдельную кастрюлю - столько, сколько планируете съесть сейчас.", 
                "Доведите бульон до кипения. Добавьте вермишель (примерно 20 г на порцию) или нарезанный картофель (1 средняя картофелина на порцию).", 
                "Варите до готовности: вермишель - столько, сколько указано на упаковке, картофель - пока не станет мягким и легко протыкаться вилкой.", 

                ],
                note: "Готовый куриный бульон можно разлить по порциям (примерно по 500 мл) и заморозить. Так у вас всегда будет основа для быстрых супов или соусов."
             },
            en: {
                title: "Chicken Broth",
                meta:  {
                    time: "90 minutes",
                    servings: "Serves 12"
                  },
                ingredients: [
                "700-1000 g chicken (preferably bone-in)", 
                "1 onion", 
                "1 carrot", 
                "1 bunch of dill", 
                "5 peppercorns", 
                "Salt to taste", 

                ],
                instructions: [
                "Place the chicken in a big pot and cover with cold water.", 
                "Set over high heat and bring to a boil.", 
                "Skim off any foam that rises to the surface.", 
                "Add the salt, peppercorns, dill, peeled carrot, and onion. Reduce the heat so the broth simmers gently.", 
                "Cover with a lid and cook for 1-1.5 hours.", 
                "Once the broth is ready, remove the onion, carrot, and herbs (if used).", 
                "Lift out the chicken, allow it to cool slightly, then separate the meat from the bones. Slice or shred and return the meat to the broth (or store separately if preparing ahead).", 
                "If you plan to add vermicelli or potatoes, pour the required amount of broth into a separate saucepan — only as much as you intend to serve now.", 
                "Bring the broth to a boil. Add vermicelli (about 20 g per serving) or diced potatoes (1 medium potato per serving).", 
                "Cook until done: vermicelli according to the package instructions; potatoes until tender and easily pierced with a fork.", 

                ],
                note: "The finished chicken broth can be divided into portions (approximately 500 ml each) and frozen. This way, you will always have a convenient base for quick soups or sauces."
             }
        },
        "soup_creamy_pumpkin_soup":  {
            ru: {
                title: "Крем-суп из тыквы",
                meta:  {
                    time: "55 мин",
                    servings: "6 порций"
                  },
                ingredients: [
                "1 кг очищенной тыквы", 
                "2 средние моркови", 
                "2 средних лука", 
                "3 зубчика чеснока", 
                "1 ч.л. сухого имбиря", 
                "800-900 мл бульона (можно заменить на воду)", 
                "200 мл 20% сливок", 
                "Соль, перец", 

                ],
                instructions: [
                "Тыкву нарежьте кубиками со стороной 2-3 см. Морковь нарежьте тонкими кружочками или полукружьями. Лук нарежьте мелким кубиком.", 
                "Сначала обжарьте лук до прозрачности. Добавьте морковь, жарьте еще 5 минут. Добавьте свежий чеснок и имбирь, жарьте 1 минуту.", 
                "Перемешайте и прогревайте специи вместе с овощами буквально 30-60 секунд.", 
                "Высыпьте всю тыкву в кастрюлю. Перемешайте и готовьте все вместе 5-7 минут. Тыква должна немного поджариться.", 
                "Залейте овощи горячей водой или бульоном. Жидкость должна почти полностью покрывать овощи.", 
                "Добавьте соль, перец. Доведите до кипения, убавьте огонь до минимума, накройте крышкой и варите до мягкости овощей.", 
                "Снимите кастрюлю с плиты. Дайте супу постоять 2-3 минуты, чтобы он немного остыл.", 
                "Возьмите погружной блендер и тщательно измельчите содержимое кастрюли до состояния абсолютно гладкого пюре. Движения лучше делать круговыми, чтобы захватить все кусочки. Для идеальной текстуры пропустите суп через сито.", 
                "Влейте в суп-пюре сливки и тщательно перемешайте ложкой. Поставьте кастрюлю на самый маленький огонь. Если суп получился слишком густой, добавьте еще бульона (или воды).", 
                "Прогревайте суп, постоянно помешивая. Как только появятся первые пузырьки воздуха, сразу выключайте.", 

                ],
                note: "К крем-супу отлично подойдут <a href='snaks_garlic_croutons.html' class='elegant-link keep-link'>чесночные сухарики</a>."
             },
            en: {
                title: "Сreamy Pumpkin Soup",
                meta:  {
                    time: "55 minutes",
                    servings: "Serves 6"
                  },
                ingredients: [
                "1 kg peeled pumpkin", 
                "2 medium carrots", 
                "2 medium onions", 
                "3 garlic cloves", 
                "1 tsp ground ginger", 
                "800–900 ml broth (can be replaced with water)", 
                "200 ml 20% cream", 
                "Salt, black pepper", 

                ],
                instructions: [
                "Cut the pumpkin into 2–3 cm cubes. Slice the carrots into thin rounds or half-moons. Dice the onions finely.", 
                "First, sauté the onions for 3–4 minutes. Add the carrots and cook for another 5 minutes. Add fresh garlic and ginger, cooking for 1 minute.", 
                "Stir and heat the spices with the vegetables for 30–60 seconds.", 
                "Add all the pumpkin to the pot, mix, and cook together for 5–7 minutes until the pumpkin starts to brown slightly.", 
                "Pour in hot water or broth so that the liquid almost fully covers the vegetables.", 
                "Season with salt and pepper. Bring to a boil, then reduce heat to a minimum, cover, and simmer until the vegetables are tender.", 
                "Remove the pot from the heat and let the soup rest for 2–3 minutes to cool slightly.", 
                "Use an immersion blender to puree the soup until completely smooth. Move the blender in circular motions to capture all pieces. For an ideal texture, strain the soup through a fine sieve.", 
                "Stir in the cream thoroughly and place the pot over the lowest heat. If the soup is too thick, add more broth (or water).", 
                "Heat the soup while stirring constantly. As soon as the first bubbles appear, immediately remove from heat.", 

                ],
                note: "<a href='snaks_garlic_croutons.html' class='elegant-link keep-link'>Garlic croutons</a> fit here perfectly."
             }
        },
        "soup_creamy_mashroom_soup":  {
            ru: {
                title: "Крем-суп из шампиньонов",
                meta:  {
                    time: "45 мин",
                    servings: "4 порции"
                  },
                ingredients: [
                "400 г шампиньонов", 
                "300 г картофеля", 
                "600 мл воды или куриного бульона", 
                "200 мл сливок (20%)", 
                "1 луковица", 
                "20 г сливочного масла", 
                "10 мл растительного масла", 
                "Соль, перец по вкусу", 

                ],
                instructions: [
                "Очистите картофель и нарежьте небольшими кубиками - так он сварится быстрее.", 
                "Залейте картофель водой, поставьте на максимальный огонь и доведите до кипения.", 
                "После закипания посолите, убавьте огонь и варите до мягкости (картофель должен легко протыкаться вилкой). Воду от картофеля слейте.", 
                "Тем временем очистите шампиньоны. Удобнее всего делать это с помощью небольшой щетки (пригодится старая зубная щетка).", 
                "В сковороде разогрейте растительное масло, добавьте сливочное. Обжарьте мелко нарезанный лук до прозрачности.", 
                "Добавьте к луку нарезанные шампиньоны. Жарьте на сильном огне, пока не выпарится вся жидкость, а грибы не подрумянятся. На этом этапе не солите - иначе грибы пустят сок и начнут тушиться.", 
                "Переложите обжаренные грибы к картофелю, влейте воду или бульон и прогрейте массу.", 
                "Измельчите суп погружным блендером до состояния гладкого пюре.", 
                "Посолите, поперчите по вкусу и влейте сливки.", 
                "Поставьте суп на самый маленький огонь и прогревайте, постоянно помешивая, 2-3 минуты. Как только появятся первые пузырьки - суп готов.", 

                ],
                note: "К крем-супу отлично подойдут <a href='snaks_garlic_croutons.html' class='elegant-link keep-link'>чесночные сухарики</a>."
             },
            en: {
                title: "Creamy Mushroom Soup",
                meta:  {
                    time: "45 minutes",
                    servings: "Serves 4"
                  },
                ingredients: [
                "700-1000 g chicken (preferably bone-in)", 
                "1 onion", 
                "1 carrot", 
                "1 bunch of dill", 
                "5 peppercorns", 
                "Salt to taste", 

                ],
                instructions: [
                "Place the chicken in a big pot and cover with cold water.", 
                "Set over high heat and bring to a boil.", 
                "Skim off any foam that rises to the surface.", 
                "Add the salt, peppercorns, dill, peeled carrot, and onion. Reduce the heat so the broth simmers gently.", 
                "Cover with a lid and cook for 1-1.5 hours.", 
                "Once the broth is ready, remove the onion, carrot, and herbs (if used).", 
                "Lift out the chicken, allow it to cool slightly, then separate the meat from the bones. Slice or shred and return the meat to the broth (or store separately if preparing ahead).", 
                "If you plan to add vermicelli or potatoes, pour the required amount of broth into a separate saucepan — only as much as you intend to serve now.", 
                "Bring the broth to a boil. Add vermicelli (about 20 g per serving) or diced potatoes (1 medium potato per serving).", 
                "Cook until done: vermicelli according to the package instructions; potatoes until tender and easily pierced with a fork.", 

                ],
                note: "<a href='snaks_garlic_croutons.html' class='elegant-link keep-link'>Garlic croutons</a> fit here perfectly."
             }
        },
        "main_dish_pork_stew_with_potatoes":  {
            ru: {
                title: "Жаркое из свинины",
                meta:  {
                    time: "100 мин",
                    servings: "6 порций"
                  },
                ingredients: [
                "800 г свинины из лопатки", 
"800 г картофеля", 
"500 мл бульона", 
"1 средняя луковица", 
"1 средняя морковь", 
"2 ст.л. томатной пасты", 
"1 лавровый лист", 
"Соль, перец, паприка, чили - по вкусу", 

                ],
                instructions: [
                "Свинину и картофель нарежьте небольшими кубиками со стороной 3-4 сантиметра. Лук и морковь нарежьте полукольцами.", 
"Разогрейте кастрюлю с толстым дном и влейте немного масла. Выложите мясо в один слой и ждите, пока не образуется корочка.", 
"Переверните мясо так, чтобы корочка появилась со всех сторон кусочков. Затем выложите мясо из кастрюли в отдельную миску, а в кастрюлю добавьте лук с морковью.", 
"Обжаривайте овощи, пока лук не пожелтеет. Затем добавьте томатную пасту и жарьте еще 1-2 минуты. После этого верните мясо в кастрюлю.", 
"Влейте в кастрюлю столько бульона, чтобы он покрывал мясо на две трети. Добавьте приправы, перемешайте, накройте крышкой и тушите на слабом огне 40-50 минут.", 
"Затем добавьте картофель. При необходимости долейте немного воды и тушите еще 25-30 минут до полной готовности картофеля.", 

                ],
                note: ""
             },
            en: {
                title: "Pork Stew with Potatoes",
                meta:  {
                    time: "100 minutes",
                    servings: "Serves 6"
                  },
                ingredients: [
                "800 g pork shoulder", 
"800 g potatoes", 
"500 ml broth", 
"1 medium onion", 
"1 medium carrot", 
"2 tbsp tomato paste", 
"1 bay leaf", 
"Salt, pepper, paprika, chili — to taste", 

                ],
                instructions: [
                "Cut the pork and potatoes into small cubes, about 1.5 inches (3–4 cm) in size. Slice the onion and carrot into half-rings.", 
"Heat a heavy-bottomed pot and add a little oil. Put the meat in a single layer and wait until it develops a crust.", 
"Flip the meat so it gets a crust on all sides. Then take the meat out of the pot and set it aside in a bowl. Add the onion and carrot to the pot.", 
"Sauté the vegetables until the onion turns yellow. Then add the tomato paste and cook for another 1–2 minutes. After that, return the meat to the pot.", 
"Pour in enough broth to cover the meat about two-thirds of the way. Add the seasonings, stir, cover, and simmer over low heat for 40–50 minutes.", 
"Add the potatoes. If needed, pour in a little more water and simmer for another 25–30 minutes, until the potatoes are fully cooked.", 

                ],
                note: ""
             }
        },
        "main_dish_cream_mustard_chicken":  {
            ru: {
                title: "Курица в сливочно-горчичном соусе",
                meta:  {
                    time: "120 мин",
                    servings: "5 порций"
                  },
                ingredients: [
                "700 г куриных бедрышек без кости", 
"200 г сливок (10%-15%)", 
"200 мл куриного бульона", 
"1 средняя луковица", 
"4 зубчика чеснока", 
"1 ч.л. дижонской горчицы", 
"Соль, перец, орегано", 
"Масло для жарки", 

                ],
                instructions: [
                "Мелко нарежьте лук и обжарьте его на среднем огне 5-7 минут до мягкости.", 
"Добавьте чеснок, нарезанный мелким кубиком, и прогрейте еще минуту до появления аромата.", 
"Куриные бедра можно оставить цельными или разрезать на 2-3 крупных куска. Обжарьте их по 3-4 минуты с каждой стороны до румяной корочки.", 
"Влейте бульон и сливки, добавьте горчицу и специи, перемешайте.", 
"Накройте крышкой и томите на медленном огне 60-90 минут, пока мясо не станет легко разделяться на волокна от нажатия лопаткой.", 

                ],
                note: ""
             },
            en: {
                title: "Chicken in Creamy Mustard Sauce",
                meta:  {
                    time: "120 minutes",
                    servings: "Serves 5"
                  },
                ingredients: [
                "700 g boneless chicken thighs", 
"200 ml cream (10%–15%)", 
"200 ml chicken broth", 
"1 medium onion", 
"4 garlic cloves", 
"1 tsp Dijon mustard", 
"Salt, pepper, oregano to taste", 
"Oil for frying", 

                ],
                instructions: [
                "Finely chop the onion and sauté over medium heat for 5–7 minutes until soft and translucent.", 
"Add the garlic, finely diced, and cook for another minute until fragrant.", 
"Chicken thighs can be left whole or cut into 2–3 large pieces. Brown them for 3–4 minutes per side until golden.", 
"Pour in the broth and cream, add the mustard and seasonings, and stir to combine.", 
"Cover and simmer over low heat for 60–90 minutes, until the meat is tender enough to easily fall apart when pressed with a spatula.", 

                ],
                note: ""
             }
        },
        "main_dish_chicken_meatballs":  {
            ru: {
                title: "Куриные котлеты",
                meta:  {
                    time: "45 мин",
                    servings: "6-8 порций"
                  },
                ingredients: [
                "700-800 г куриного фарша", 
"2 средние луковицы (~200-250 г)", 
"2-3 зубчика чеснока (по желанию)", 
"1 куриное яйцо", 
"4-5 кусочков белого хлеба (только мякоть)", 
"150 мл молока (для замачивания хлеба)", 
"2 ст.л. сметаны (или греческого йогурта)", 
"1 ч.л. соли", 
"1 ч.л. копченой паприки (по желанию)", 
"1/2 ч.л. перца", 
"Растительное или сливочное масло для жарки", 

                ],
                instructions: [
                "Замочите мякоть батона в молоке на 5-7 минут, затем хорошо отожмите (почти досуха).", 
"Мелко нарежьте лук и чеснок. Обжарьте их на растительном масле до мягкости и прозрачности. Полностью остудите.", 
"В большой миске соедините куриный фарш, отжатый хлеб, остывший лук с чесноком, яйцо, сметану, соль, перец и паприку.", 
"Тщательно вымешайте фарш руками. Затем поднимите его и с силой бросьте обратно в миску - повторите 10-15 раз. Это сделает котлеты нежными и плотными.", 
"По желанию: уберите фарш в холодильник на 20–30 минут — так он лучше лепится.", 
"Смочите руки холодной водой и слепите 12-15 котлет (чуть больше куриного яйца).", 
"Разогрейте масло на среднем огне. Жарьте котлеты по 3-4 минуты с каждой стороны до золотистой корочки.", 
"Затем поставьте их в духовку, разогретую до 180 °C, на 10 минут (или до того момента, пока фарш внутри полностью не побелеет).", 

                ],
                note: "К фаршу можно добавить один кабачок, натертой на средней терке"
             },
            en: {
                title: "Chicken Meatballs",
                meta:  {
                    time: "45 minutes",
                    servings: "Serves 6-8"
                  },
                ingredients: [
                "700–800 g ground chicken", 
"2 medium onions (~200–250 g)", 
"2–3 cloves garlic (optional)", 
"1 egg", 
"4–5 slices of white bread (crumb only)", 
"150 ml milk (for soaking the bread)", 
"2 tbsp sour cream (or Greek yogurt)", 
"1 tsp salt", 
"1 tsp smoked paprika (optional)", 
"1/2 tsp black pepper", 
"Vegetable oil or butter, for frying", 

                ],
                instructions: [
                "Soak the bread crumb in the milk for 5–7 minutes, then squeeze out as much liquid as possible.", 
"Finely chop the onion and garlic. Sauté them in vegetable oil until soft and translucent. Let cool completely.", 
"In a large bowl, combine the ground chicken, squeezed bread, cooled onion and garlic, egg, sour cream, salt, black pepper, and smoked paprika.", 
"Knead the mixture thoroughly by hand. Then lift it up and firmly throw it back into the bowl 10–15 times. This helps make the patties tender while keeping them firm.", 
"If desired, refrigerate the mixture for 20–30 minutes to make it easier to shape.", 
"Lightly wet your hands with cold water and shape the mixture into 12–15 patties, each slightly larger than an egg.", 
"Heat the oil over medium heat. Fry the patties for 3–4 minutes per side until golden brown.", 
"Transfer the patties to a preheated 180°C (350°F) oven and bake for 10 minutes, or until the centers are fully cooked.", 

                ],
                note: "For extra juiciness, you can add one medium zucchini, grated on the coarse side of a box grater, to the meat mixture."
             }
        },
        "main_dish_chicken_wings_soy_tomato_marinate":  {
            ru: {
                title: "Куриные крылышки в соево-томатном маринаде",
                meta:  {
                    time: "180 мин",
                    servings: "4 порций"
                  },
                ingredients: [
                "1,5 кг куриных крыльев", 
                "30 гр греческого йогурта", 
                "150 мл молока", 
                "3 зубчика чеснока", 
                "25 г оливкого масла", 
                "30 г томатной пасты", 
                "30 г меда", 
                "15 г зернистой горчицы", 
                "Соль, перец, паприка, чили - по вкусу", 

                ],
                instructions: [
                "Разделите куриные крылышки по суставам на 3 части. Для рецепта понадобятся плечевая (толстая) и локтевая (средняя) части.", 
                "Соедините все остальные ингредиенты и тщательно перемешайте.", 
                "Поместите крылышки в маринад, накройте пленкой и уберите в холодильник на 2 часа.", 
                "Разогрейте духовку до 200°C.", 
                "Выложите крылышки на противень, застеленный бумагой для выпечки, в один слой и запекайте 20 минут.", 
                "Через 20 минут переверните крылышки и готовьте еще 10-15 минут. Если за 5 минут до окончания корочка еще не образовалась, включите режим гриля.", 

                ],
                note: ""
             },
            en: {
                title: "Chicken Wings in Soy-Tomato Marinade",
                meta:  {
                    time: "180 minutes",
                    servings: "Serves 4"
                  },
                ingredients: [
                "1.5 kg chicken wings", 
                "30 g Greek yogurt", 
                "150 ml milk", 
                "3 garlic cloves", 
                "25 g olive oil", 
                "30 g tomato paste", 
                "30 g honey", 
                "15 g wholegrain mustard", 
                "Salt, black pepper, paprika, chili — to taste", 

                ],
                instructions: [
                "Separate the chicken wings at the joints into three parts. For this recipe, use the drumette (the thick upper section) and the wingette (the middle section).", 
                "Combine all the remaining ingredients and mix thoroughly.", 
                "Place the wings in the marinade, cover with plastic wrap, and refrigerate for 2 hours.", 
                "Preheat the oven to 200°C.", 
                "Arrange the wings in a single layer on a baking tray lined with parchment paper and bake for 20 minutes.", 
                "After 20 minutes, turn the wings over and cook for an additional 10–15 minutes. If the skin has not crisped during the last 5 minutes, switch on the grill/broiler setting.", 

                ],
                note: ""
             }
        },
        "main_dish_chicken_curry":  {
            ru: {
                title: "Курица карри",
                meta:  {
                    time: "40 мин",
                    servings: "4 порции"
                  },
                ingredients: [
                "700 г куриной грудки", 
                "500 г нарезанных помидоров", 
                "200 г 20% сливок", 
                "1 луковица", 
                "10 г кукурузного крахмала (по желанию, для более приятной текстуры)", 
                "Соль, перец, приправа карри, хлопья чили (по желанию, для любителей острого)", 

                ],
                instructions: [
                "Нарежьте куриное филе кусочками и обжарьте на сильном огне. Готовьте 3-5 минут на максимальном нагреве. Приправьте солью и перцем.", 
                "После того, как перевернете курицу, добавьте на сковороду лук, нарезанный четвертинками колец.", 
                "Когда курица будет почти готова, убавьте огонь до среднего и добавьте нарезанные помидоры, потомите.", 
                "Добавьте сливки, перемешайте и снова оставьте томиться на 3-5 минут.", 
                "Добавляйте приправу карри постепенно, регулируя количество по вкусу. Если хотите получить более острый карри, можно также добавить хлопья чили.", 
                "Смешайте все вместе, убавьте огонь до минимума и всыпьте кукурузный крахмал.", 
                "Перемешайте и дайте курице потушиться в течение 10-15 минут, чтобы она полностью пропиталась соусом.", 

                ],
                note: "Острая курица карри отлично идет с рисом и салатными листьями."
             },
            en: {
                title: "Chicken Curry",
                meta:  {
                    time: "40 min",
                    servings: "Serves 4"
                  },
                ingredients: [
                "700 g chicken breast", 
                "500 g chopped tomatoes", 
                "200 g 20% cream", 
                "1 onion", 
                "10 g cornstarch (optional, for a smoother texture)", 
                "Salt, pepper, curry seasoning, chili flakes (optional, for spice lovers)", 

                ],
                instructions: [
                "Cut the chicken fillet into pieces and fry over high heat. Cook for 3-5 minutes at maximum heat level. Season with salt and pepper.", 
                "After flipping the chicken, add the onion sliced into quarter rings to the pan.", 
                "When the chicken is almost cooked through, reduce the heat to medium and add the chopped tomatoes. Let it simmer.", 
                "Add the cream, stir, and let it simmer again for 3-5 minutes.", 
                "Add the curry seasoning gradually, adjusting the amount to taste. If you prefer a spicier curry, you can also add chili flakes.", 
                "Mix everything together, reduce the heat to minimum, and add the cornstarch.", 
                "Stir and let the chicken simmer for 10-15 minutes so it fully absorbs the sauce.", 

                ],
                note: "Spicy chicken curry goes great with rice and salad greens."
             }
        },
        "main_dish_asian_chicken":  {
            ru: {
                title: "Курица по-азиатски",
                meta:  {
                    time: "45 мин",
                    servings: "6 порций"
                  },
                ingredients: [
                "700 г куриного филе", 
                "300 г шампиньоны", 
                "1 болгарский перец", 
                "1 средняя луковица", 
                "4 зубчика чеснока", 
                "6 ст.л. соевого соуса", 
                "1 ч.л. меда", 
                "2 ч.л. кунжутного масла", 
                "50 мл воды", 
                "2 ч.л. кукурзного крахмала", 
                "Соль, перец, имбирь, паприка, чили - по вкусу", 

                ],
                instructions: [
                "Филе нарежьте тонкими полосками (соломкой) поперек волокон. Сложите в миску, добавьте 2 ст.л. соевого соуса, добавьте крахмал и хорошо перемешайте руками. Оставьте мариноваться на 15-20 минут. Крахмал создаст защитную корочку и сделает мясо очень нежным.", 
                "Шампиньоны нарежьте пластинками или четвертинками (если мелкие). Болгарский перец - соломкой. Лук - полукольцами. Чеснок мелко порубите ножом.", 
                "В отдельной пиале смешайте 4 ст.л. соевого соуса, мед, кунжутное масло, измельченный зубчик чеснока и воду. Перемешайте до растворения меда.", 
                "Сильно разогрейте глубокую сковороду с растительным маслом. Выложите курицу и жарьте 3-4 минуты, постоянно помешивая, до побеления и легкой румяности. Переложите курицу обратно в миску.", 
                "В ту же сковороду, если нужно, добавьте еще масла и высыпьте шампиньоны. Жарьте на сильном огне, пока они не пустят сок и он не выпарится, а грибы не подрумянятся (около 4-5 минут).", 
                "К грибам добавьте лук и оставшийся чеснок. Жарьте 1 минуту до аромата. Добавьте имбирь, чили и паприку", 
                "Еще раз быстро перемешайте соус в пиале и влейте его в сковороду. Готовьте, постоянно помешивая, буквально 1-2 минуты, пока соус слегка не загустеет и не обволочет все ингредиенты. Выключайте огонь.", 

                ],
                note: "Для красивой подачи посыпьте рубленым зеленым луком и кунжутом."
             },
            en: {
                title: "Asian Chicken",
                meta:  {
                    time: "45 minutes",
                    servings: "Serves 6"
                  },
                ingredients: [
                "700 g chicken fillet", 
                "300 g champignons (button mushrooms)", 
                "1 bell pepper", 
                "1 medium onion", 
                "4 cloves garlic", 
                "6 tbsp soy sauce", 
                "1 tsp honey", 
                "2 tsp sesame oil", 
                "50 ml water", 
                "2 tsp cornstarch", 
                "Salt, pepper, ginger, paprika, chili – to taste", 

                ],
                instructions: [
                "Cut the fillet into thin strips (julienne), slicing across the grain. Place in a bowl, add 2 tbsp of soy sauce and the cornstarch, and mix well by hand. Let marinate for 15–20 minutes. The cornstarch will create a light coating and keep the meat very tender.", 
                "Slice the mushrooms or cut into quarters (if small). Cut the bell pepper into strips. Slice the onion into half-rings. Finely chop the garlic with a knife.", 
                "In a separate bowl, mix 4 tbsp of soy sauce, honey, sesame oil, 1 minced garlic clove, and water. Stir until the honey is dissolved.", 
                "Heat a deep frying pan or wok over high heat with vegetable oil. Add the chicken and cook for 3–4 minutes, stirring constantly, until it turns white and lightly browned. Transfer the chicken back to the bowl.", 
                "In the same pan, add more oil if needed and add the mushrooms. Cook over high heat until they release their liquid, it evaporates, and the mushrooms become golden (about 4–5 minutes).", 
                "Add the onion and remaining garlic to the mushrooms. Cook for 1 minute until fragrant. Add ginger, chili, and paprika.", 
                "Stir the sauce again and pour it into the pan. Cook, stirring constantly, for 1–2 minutes until the sauce slightly thickens and coats all the ingredients. Remove from heat.", 

                ],
                note: "For a nice serving sprinkle with chopped green onions and sesame seeds."
             }
        },
        "main_dish_chicken_broccoli_creamy_sauce":  {
            ru: {
                title: "Курица с брокколи в сливочном соусе",
                meta:  {
                    time: "50 мин",
                    servings: "4 порции"
                  },
                ingredients: [
                "700 г куриной грудки", 
                "200-250 брокколи", 
                "220 мл 20% сливок70 г твердого сыра (например, Пармезан)", 
                "30 г сливочного масла", 
                "2 зубчика чеснока", 
                "1 ч.л. кукурузного крахмала (опционально)", 
                "Соль, перец, орегано - по вкусу", 

                ],
                instructions: [
                "Куриное филе нарежьте кусочками или полосками. Если позволяет время, то в миске смешайте нарезанное мясо с 2 ст. ложками сливок и крахмалом. Перемешайте руками, чтобы масса слегка обволакивала каждый кусочек. Оставьте мариноваться при комнатной температуре на 15-25 минут.", 
                "На сильном огне разогрейте сковороду с небольшим количеством растительного или сливочного масла. Выложите курицу в один слой. Жарьте до легкой румяной корочки. ", 
                "Если брокколи свежая, то предварительно разберите на соцветия, если замороженная - используйте без разморозки.", 
                "Готовую курицу переложите на тарелку и накройте, чтобы сохранить тепло.", 
                "В ту же сковороду добавьте сливочное масло и растопите его на среднем огне. Высыпьте брокколи. Обжаривайте на среднем огне 2-3 минуты, помешивая.", 
                "Добавьте к брокколи мелко нарезанный чеснок и сушеный орегано. Прогрейте все вместе 20-30 секунд, до появления яркого чесночного аромата.", 
                "Влейте в сковороду оставшиеся сливки. Посолите и поперчите по вкусу. Доведите соус до легкого кипения, затем убавьте огонь до минимума и прогревайте 1-2 минуты, пока соус слегка не загустеет. Не давайте бурно кипеть, чтобы сливки не свернулись.", 
                "Натрите сыр на мелкой терке. Засыпьте его в сковороду с соусом и брокколи. Перемешивайте, пока сыр полностью не расплавится.", 
                "Выложите обжаренную курицу обратно в сковороду с готовым соусом. Перемешайте, прогревайте все вместе буквально пару минут, чтобы курица пропиталась ароматами.", 

                ],
                note: ""
             },
            en: {
                title: "Chicken with Broccoli in Cream Sauce",
                meta:  {
                    time: "50 minutes",
                    servings: "Serves 4"
                  },
                ingredients: [
                "700 g chicken breast", 
                "200–250 g broccoli", 
                "220 ml 20% cream", 
                "70 g hard cheese (e.g., Parmesan)", 
                "30 g butter", 
                "2 garlic cloves", 
                "1 tsp cornstarch (optional)", 
                "Salt, black pepper, oregano — to taste", 

                ],
                instructions: [
                "Cut the chicken breast into pieces or strips. If time allows, combine the chicken in a bowl with 2 tbsp of the cream and the cornstarch. Mix by hand so the mixture lightly coats each piece. Leave to marinate at room temperature for 15–25 minutes.", 
                "Heat a pan over high heat with a small amount of vegetable oil or butter. Arrange the chicken in a single layer and sear until lightly golden.", 
                "If using fresh broccoli, divide it into florets. If frozen, use directly without thawing.", 
                "Transfer the cooked chicken to a plate and cover to keep warm.", 
                "In the same pan, add the butter and melt over medium heat. Add the broccoli and sauté for 2–3 minutes, stirring occasionally.", 
                "Add the finely chopped garlic and dried oregano. Cook for 20–30 seconds until fragrant.", 
                "Pour in the remaining cream (about 180–200 ml). Season with salt and pepper. Bring to a gentle simmer, then reduce the heat to low and cook for 1–2 minutes until slightly thickened. Do not allow it to boil vigorously to prevent curdling.", 
                "Grate the cheese finely and add it to the pan. Stir until completely melted.", 
                "Return the chicken to the pan with the sauce and broccoli. Stir and heat together for a couple of minutes so the chicken absorbs the flavors.", 

                ],
                note: "The casserole can be prepared in the evening and gently reheated before serving."
             }
        },
        "main_dish_chicken_mashrooms_creamy_sauce":  {
            ru: {
                title: "Курица с грибами в сливочном соусе",
                meta:  {
                    time: "55 мин",
                    servings: "4 порции"
                  },
                ingredients: [
                "700 г куриной грудки", 
                "250 гр шампиньонов", 
                "220 мл 20% сливок", 
                "100 гр сыра", 
                "3 головки чеснока", 
                "1 ч.л. кукурузного крахмала (опционально)", 
                "Соль, перец по вкусу", 

                ],
                instructions: [
                "Куриное филе нарежьте кусочками или полосками. Если позволяет время, то в миске смешайте нарезанное мясо с 2 ст. ложками сливок и крахмалом. Перемешайте руками, чтобы масса слегка обволакивала каждый кусочек. Оставьте мариноваться при комнатной температуре на 15-25 минут.", 
                "На сильном огне разогрейте сковороду с небольшим количеством растительного или сливочного масла. Выложите курицу в один слой. Жарьте до легкой румяной корочки. ", 
                "Промойте шампиньоны. Если они крупные - нарежьте на четвертинки вдоль ножки.Готовую курицу переложите на тарелку и накройте, чтобы сохранить тепло.", 
                "В ту же сковороду добавьте сливочное масло и растопите его на среднем огне. Высыпьте шампиньоны. Обжаривайте на максимальном огне, пока вода из них не выпарится.", 
                "Добавьте к шампиньонам мелко нарезанный чеснок. Прогрейте все вместе 20-30 секунд, до появления яркого чесночного аромата.", 
                "Влейте в сковороду оставшиеся сливки. Посолите и поперчите по вкусу. Доведите соус до легкого кипения, затем убавьте огонь до минимума и прогревайте 1-2 минуты, пока соус слегка не загустеет. Не давайте бурно кипеть, чтобы сливки не свернулись.", 
                "Натрите сыр на мелкой терке. Засыпьте его в сковороду с соусом и брокколи. Перемешивайте, пока сыр полностью не расплавится.", 
                "Выложите обжаренную курицу обратно в сковороду с готовым соусом. Перемешайте, прогревайте все вместе буквально пару минут, чтобы курица пропиталась ароматами.", 

                ],
                note: "Курица идеальна как начинка для фаршированных блинов."
             },
            en: {
                title: "Chicken with Mashrooms in Cream Sauce",
                meta:  {
                    time: "55 minutes",
                    servings: "Serves 4"
                  },
                ingredients: [
                "700 g chicken breast", 
                "250 g champignon mushrooms", 
                "220 ml 20% cream", 
                "100 g cheese", 
                "3 garlic bulbs", 
                "1 tsp cornstarch (optional)", 
                "Salt and black pepper to taste", 

                ],
                instructions: [
                "Cut the chicken breast into pieces or strips. If time allows, combine the chicken with 2 tbsp of cream and the cornstarch in a bowl. Mix by hand so the mixture lightly coats each piece. Let marinate at room temperature for 15–25 minutes.", 
                "Heat a pan over high heat with a small amount of vegetable oil or butter. Arrange the chicken in a single layer and sear until lightly golden.", 
                "Rinse the mushrooms. If large, cut them into quarters lengthwise.", 
                "Transfer the cooked chicken to a plate and cover to keep warm.", 
                "In the same pan, add a little butter and melt over medium heat. Add the mushrooms and cook over high heat until all released moisture evaporates.", 
                "Add the finely chopped garlic and cook for 20–30 seconds until fragrant.", 
                "Pour in the remaining cream (about 180–200 ml). Season with salt and pepper. Bring to a gentle simmer, then reduce the heat and cook for 1–2 minutes until slightly thickened. Do not let it boil vigorously to prevent curdling.", 
                "Grate the cheese finely and add it to the pan. Stir until completely melted.", 
                "Return the chicken to the pan and mix well. Heat together for a couple of minutes so the chicken absorbs the flavors.", 

                ],
                note: "Chicken is perfect as a filling for stuffed pancakes."
             }
        },
        "main_dish_lasagna":  {
            ru: {
                title: "Лазанья",
                meta:  {
                    time: "90 мин",
                    servings: "8-10 порций"
                  },
                ingredients: [
                "800 г фарша", 
                "500 г концентрированного томатного сока", 
                "N листов лазаньи (точное количество никогда неизвестно)", 
                "600 г сыра (например, для пиццы)", 
                "500 мл молока", 
                "50 г муки", 
                "50 г сливочного масла", 
                "Соль, перец, базилик, паприка, чили по вкусу", 

                ],
                instructions: [
                "Обжарьте фарш на сильном огне до полной готовности, приправляя специями по вкусу.", 
                "Добавьте томатный сок и сушеный базилик, убавьте огонь до минимума и тушите 5 минут.", 
                "Приготовьте соус бешамель (или используйте готовый): растопите сливочное масло в кастрюльке, добавьте муку и взбивайте венчиком около 2 минут до загустения. Постепенно влейте молоко, непрерывно взбивая до однородности, затем приправьте солью и перцем и снова перемешайте.", 
                "Разогрейте духовку до 180°C.", 
                "Соберите лазанью следующим образом: распределите тонкий слой соуса бешамель по дну формы для запекания, затем выложите листы лазаньи, половину мясного соуса, треть сыра и немного бешамеля. Повторите слой: снова листы лазаньи, оставшийся мясной соус, еще треть сыра и бешамель. Завершите листами лазаньи, оставшимся бешамелем и остатками сыра. Накройте форму фольгой.", 
                "Запекайте 45 минут. Затем снимите фольгу, включите режим верхнего гриля и запекайте до образования золотистой сырной корочки.", 

                ],
                note: "Если располагаете временем, сделайте классический <a href='sauce_bolognese.html' class='elegant-link keep-link'>соус Болонезе</a>."
             },
            en: {
                title: "Lasagna",
                meta:  {
                    time: "90 minutes",
                    servings: "Serves 8-10"
                  },
                ingredients: [
                "800 g ground meat", 
                "500 g concentrated tomato juice", 
                "Lasagna sheets (as needed; the exact quantity may vary)", 
                "600 g cheese (e.g., mozzarella or pizza cheese)", 
                "500 ml milk", 
                "50 g flour", 
                "50 g butter", 
                "Salt, pepper, basil, paprika, and chili to taste", 

                ],
                instructions: [
                "Brown the ground meat over high heat until fully cooked, seasoning to taste.", 
                "Add the tomato juice and dried basil, reduce the heat to low, and simmer for 5 minutes.", 
                "Prepare the béchamel sauce (or use a ready-made one): melt the butter in a saucepan, add the flour, and whisk for about 2 minutes until slightly thickened. Gradually pour in the milk, whisking continuously until smooth. Season with salt and pepper and stir well.", 
                "Preheat the oven to 180°C.", 
                "Assemble the lasagna as follows: spread a thin layer of béchamel sauce over the bottom of the baking dish, then add a layer of lasagna sheets, half of the meat sauce, one-third of the cheese, and a little béchamel. Repeat with another layer of lasagna sheets, the remaining meat sauce, another third of the cheese, and béchamel. Finish with lasagna sheets, the remaining béchamel, and the rest of the cheese. Cover with foil.", 
                "Bake for 45 minutes. Remove the foil, switch to the top grill/broil setting, and bake until a golden cheese crust forms.", 

                ],
                note: "If you have time, try the classic <a href='sauce_bolognese.html' class='elegant-link keep-link'>sauce Bolognese</a>."
             }
        },
        "main_dish_orzo":  {
            ru: {
                title: "Орзо с греческой колбаской",
                meta:  {
                    time: "25 мин",
                    servings: "6 порций"
                  },
                ingredients: [
                "500 г орзо", 
                "300 г бульона", 
                "200 г греческой колбасы", 
                "50 г феты", 
                "50 г томатной пасты", 
                "1 луковица", 
                "4 зубчика чеснока", 
                "Соль, перец, паприка, чили", 

                ],
                instructions: [
                "Сварите орзо в подсоленной воде согласно инструкции на упаковке.", 
                "Тем временем обжарьте колбасу на сильном огне. Добавьте лук и выдавите чеснок.", 
                "Когда орзо сварится, слейте почти всю воду, оставив небольшое количество воды, в которой варилась паста.", 
                "Убавьте огонь до минимума, добавьте бульон, томатную пасту, обжаренную колбасу с луком и чесноком, раскрошенную руками фету и приправы.", 
                "Хорошо перемешайте, доведите до слабого кипения, затем снимите с огня и дайте постоять 5–10 минут перед подачей.", 

                ],
                note: "Если нет бульона, то его можно заменить на бульонный кубик, но вместо томатной пасты потребуется 500 г протертых помидоров."
             },
            en: {
                title: "Orzo with Greek Sausage",
                meta:  {
                    time: "25 minutes",
                    servings: "Serves 6"
                  },
                ingredients: [
                "500 g orzo", 
                "300 g broth", 
                "200 g Greek sausage", 
                "50 g feta", 
                "50 g tomato paste", 
                "1 onion", 
                "4 cloves of garlic", 
                "Salt, pepper, paprika, and chili", 

                ],
                instructions: [
                "Cook the orzo in salted water according to the package instructions.", 
                "Meanwhile, sear the sausage over high heat. Add the onion and press in the garlic.", 
                "Once the orzo is cooked, drain most of the water, reserving a small amount of the cooking liquid.", 
                "Reduce the heat to low, then add the broth, tomato paste, sautéed sausage with onion and garlic, hand-crumbled feta, and the seasonings.", 
                "Stir well, bring to a gentle simmer, then remove from the heat and let stand for 5–10 minutes before serving.", 

                ],
                note: "If broth is unavailable, you may substitute a stock cube; however, replace the tomato paste with 500 g of crushed tomatoes."
             }
        },
        "main_dish_pasta_carbonara":  {
            ru: {
                title: "Паста карбонара",
                meta:  {
                    time: "15 мин",
                    servings: "2 порции"
                  },
                ingredients: [
                "200 мл сливок (15-20%)", 
                "180 г спагетти", 
                "150 г копченого бекона", 
                "2 зубчика чеснока", 
                "1 яичный желток", 
                "Соль, перец", 
                "Пармиджано для подачи", 

                ],
                instructions: [
                "Сварите спагетти в слегка подсоленной воде согласно инструкции на упаковке.", 
                "Тем временем обжарьте бекон на сильном огне и добавьте чеснок.", 
                "В небольшой миске смешайте сливки с яичным желтком, солью и перцем.", 
                "Когда паста сварится, слейте почти всю воду, оставив немного воды, в которой варились спагетти.", 
                "Верните спагетти в кастрюлю и убавьте огонь до очень слабого.", 
                "Влейте сливочно-яичную смесь в бекон, постоянно помешивая, около 30 секунд. Затем добавьте все к спагетти и готовьте на слабом огне около 5 минут, аккуратно перемешивая.", 
                "Подавайте, слегка посыпав сыром пармезан.", 

                ],
                note: ""
             },
            en: {
                title: "Pasta Carbonara",
                meta:  {
                    time: "15 min",
                    servings: "Serves 2"
                  },
                ingredients: [
                "200 ml cream (15–20%)", 
                "180 g spaghetti", 
                "150 g smoked bacon", 
                "2 cloves of garlic", 
                "1 egg yolk", 
                "Salt, pepper", 
                "Parmigiano for sprinkling", 

                ],
                instructions: [
                "Cook the spaghetti in lightly salted water according to the package instructions.", 
                "Meanwhile, fry the bacon over high heat and add the garlic.", 
                "In a small bowl, mix the cream with the egg yolk, salt, and pepper.", 
                "When the pasta is cooked, drain almost all the water, leaving a little of the spaghetti cooking water.", 
                "Return the spaghetti to the pot and reduce the heat to very low.", 
                "Pour the cream and egg mixture into the bacon, stirring constantly for about 30 seconds. Then add everything to the spaghetti and cook over low heat for about 5 minutes, stirring gently.", 
                "Serve lightly sprinkled with Parmesan cheese.", 

                ],
                note: ""
             }
        },
        "main_dish_chicken_spinach_pasta":  {
            ru: {
                title: "Паста с курицей и шпинатом",
                meta:  {
                    time: "45 мин",
                    servings: "6 порций"
                  },
                ingredients: [
                "700 г куриного филе", 
                "400 г пасты", 
                "200 мл 15% сливок", 
                "150 г шпината (свежего или замороженного)", 
                "50 г пармезана (+ для подачи)", 
                "2 зубчика чеснока", 
                "2 ст.л. молока", 
                "2 ч.л. кукурзного крахмалаСоль, перец, паприка - по вкусу", 

                ],
                instructions: [
                "Нарежьте куриное филе на небльшие кусочки и переложите в миску. Добавьте щепотку соли, молоко и кукурзный крахмал. Перемешайте и оставьте на 15-20 минут.", 
                "Отварите пасту так, как указано на упаковке.", 
                "В большой сковороде с высокими бортами разогрейте оливковое масло. Выложите курицу.", 
                "Обжаривайте на среднем огне по 3-4 минуты с каждой стороны, до золотистой корочки. Курица не обязательно должна дойти до полной готовности внутри (она «дойдет» в соусе).", 
                "Добавьте сливки, измельченный чеснок и шпинат. Если шпинат свежий, вводите шпинат порциями.", 
                "Добавьте половник воды из под пасты и доведите до слабого кипения, но не кипятите бурно (сливки могут свернуться).", 
                "Добавьте сыр и перемешайте, пока он не растает. Добавьте специи.", 
                "Накройте сковороду крышкой и томите на самом маленьком огне 5-7 минут, пока курица не дойдет до полной готовности.", 
                "Объедините курицу с соусом с пастой , подавая, посыпьте еще пармезаном.", 

                ],
                note: ""
             },
            en: {
                title: "Chicken and Spinach Pasta",
                meta:  {
                    time: "45 minutes",
                    servings: "Serves 6"
                  },
                ingredients: [
                "700 g chicken breast", 
                "400 g pasta ", 
                "200 ml 15% cream", 
                "150 g fresh or frozen spinach", 
                "50 g Parmesan cheese (add more for serving)", 
                "2 garlic cloves, minced", 
                "2 tbsp milk", 
                "2 tsp cornstarch", 
                "Salt, black pepper, and paprika to taste", 

                ],
                instructions: [
                "Cut the chicken into bite-sized pieces and place them in a bowl. Add a pinch of salt, the milk, and cornstarch. Stir to combine and let it sit for 15–20 minutes.", 
                "Cook the pasta according to the package directions. Reserve about a cup of pasta water before draining.", 
                "Heat a splash of olive oil in a large, deep skillet pan over medium-high heat. Add the chicken in a single layer.", 
                "Sear the chicken for 3–4 minutes per side, until golden brown. It doesn't need to be cooked through at this point—it will finish cooking in the sauce.", 
                "Reduce the heat to medium. Add the heavy cream, minced garlic, and spinach. If using fresh spinach, add it in handfuls, stirring until it wilts before adding more.", 
                "Pour in a ladleful of the reserved pasta water and bring the sauce to a gentle simmer. Don't let it boil hard, or the cream might separate.", 
                "Stir in the Parmesan cheese until melted and smooth. Season with salt, pepper, and paprika to taste.", 
                "Cover the skillet, reduce the heat to low, and let it simmer for 5–7 minutes, until the chicken is cooked through and tender.", 
                "Toss the cooked pasta with the chicken and sauce. Serve with extra Parmesan on top.", 

                ],
                note: ""
             }
        },
        "main_dish_pelmeni":  {
            ru: {
                title: "Пельмени",
                meta:  {
                    time: "180 мин",
                    servings: "6 порций"
                  },
                ingredients: [
                "600 г фарша", 
                "500 г муки", 
                "200 г ледяной воды", 
                "1 луковица", 
                "1/2 бульонного кубика", 
                "Соль, перец", 

                ],
                instructions: [
                "Добавьте щепотку соли в ледяную воду и влейте ее в муку.", 
                "Замешивайте тесто в течение 8-12 минут. Оно должно получиться мягким, тянуться, не рваться и не липнуть к рукам.", 
                "Дайте тесту отдохнуть 30 минут.", 
                "Измельчите лук в блендере и добавьте его в фарш.", 
                "Растворите половину бульонного кубика в 50 мл воды и добавьте к фаршу. Приправьте солью и перцем, а также добавьте дополнительные специи по вкусу, например, паприки и чили, если хотите.", 
                "Слегка припылите рабочую поверхность мукой и раскатайте тесто.", 
                "Вырежьте кружочки диаметром 5-7 см. Отложите обрезки отдельно, не вмешивая их обратно в основное тесто.", 
                "Выложите примерно по 1 чайной ложке фарша на каждый кружок.", 
                "Смочите одну половину внешнего края водой, сложите в форме полумесяца, защипните края и сверните в пельмень.", 
                "Если пельмени планируете есть сразу, отварите в кипящей подсоленной воде после всплытия минут 6-7", 
                "Если пельмени замораживаете, то выложите готовые пельмени на припыленный мукой противень так, чтобы они не соприкасались.", 
                "Охладите пельмени в холодильнике в течение 20-30 минут, затем уберите в морозилку.", 
                "Через 4-6 часов переложите их в пакет или контейнер, где их можно хранить слоями.", 
                "Чтобы сварить замороженные или свежие пельмени, бросьте их в кипящую воду и варите 6-7 минут после того, как они всплывут на поверхность.", 

                ],
                note: "Лучше не раскатывать все тесто сразу, а разделить на несколько частей и сделать несколько раскаток. Остатки теста можно использовать для последней порции пельменей."
             },
            en: {
                title: "Pelmeni",
                meta:  {
                    time: "180 min",
                    servings: "Serves 6"
                  },
                ingredients: [
                "600 g ground meat", 
                "500 g flour", 
                "200 g ice-cold water", 
                "1 onion", 
                "1/2 bouillon cube", 
                "Salt, pepper", 

                ],
                instructions: [
                "Add a pinch of salt to the ice-cold water and pour it into the flour.", 
                "Knead the dough for 8-12 minutes. It should become soft, elastic, not tear, and not stick to your hands.", 
                "Let the dough rest for 30 minutes.", 
                "Blend the onion and add it to the ground meat.", 
                "Dissolve half of the bouillon cube in 50 ml of water and add it to the meat. Season with salt and pepper, and add additional spices to taste, such as paprika and chili if desired.", 
                "Lightly dust the work surface with flour and roll out the dough.", 
                "Cut out circles 5-7 cm in diameter. Set the scraps aside without kneading them back into the main dough.", 
                "Place about 1 teaspoon of filling onto each circle.", 
                "Moisten one half of the outer edge with water, fold into a half-moon shape, pinch the edges together, and shape into a dumpling.", 
                "If you plan to eat the dumplings right away, boil them in salted water for 6-7 minutes after they float to the surface.", 
                "If you are freezing the dumplings, place them on a flour-dusted tray so that they do not touch each other.", 
                "Chill the dumplings in the refrigerator for 20-30 minutes, then transfer them to the freezer.", 
                "After 4-6 hours, move them to a bag or container where they can be stored in layers.", 
                "To cook frozen or fresh dumplings, drop them into boiling water and cook for 6-7 minutes after they float to the surface.",            

                ],
                note: "It is better not to roll out all the dough at once, but to divide it into several parts and do several rollouts. The remaining dough can be used for the final batch of dumplings."
             }
        },
        "main_dish_pot_roast_beef":  {
            ru: {
                title: "Тушеная говядина",
                meta:  {
                    time: "300 мин",
                    servings: "6 порций"
                  },
                ingredients: [
                "1-1,2 кг говядины (лопатка/грудинка/голяшка)", 
                "2 средние луковицы", 
                "2 средние моркови", 
                "1 большой или 2 средних лука шалот", 
                "3-4 зубчика чеснока", 
                "500 мл сухого красного вина (Мерло, Пино Нуар)", 
                "500-600 мл говяжьего бульона или воды", 
                "50 г сливочного масла", 
                "1 лавровый лист", 
                "3 веточки тмина", 
                "1 маленькая веточка розмарина", 
                "Соль, по вкусу", 

                ],
                instructions: [
                "Мясо нарежьте кубиком 5-6 см. Посолите и оставьте минимум на 40 минут, накрыв пленкой.", 
                "В это время подготовьте овощи. Нарежьте лук на 4 части, а морковь большими шайбами, раздавите чеснок. Перевежите веточки тмина и розмарина.", 
                "Разогрейте кастрюлю с толстыми стенками, которую можно ставить в духовку. Обжарьте куски мяса так, чтобы каждый кусок был на дне кастрюли, до образования корочки со всех сторон. Важно обжарить мясо, а не начать его тушить.", 
                "Разогрейте духовку до 140°C в режиме верхнего и нижнего нагрева.", 
                "Затем выньте мясо и в эту же кастрюлю положите лук, обжарьте его 1-2 минуты, затем положите морковь, еще 3-4 минуты, затем положите чеснок, перемешайте.", 
                "Добавьте вино, соскребите со дна кастрюли весь нагар - он даст глубину вкуса. Доведите до кипения и подержите еще 2-3 минуты.", 
                "Затем верните мясо и залейте бульоном так, чтобы вода на 2/3 покрывала мясо. Доведите до легкого кипения.", 
                "Накройте кастрюлю крышкой и уберите в духовку на 3-4 часа.", 
                "Через 3 часа проверьте мясо, если оно не распадается на волокна при нажатии вилкой, увеличьте нагрев до 160°C и оставьте еще на час.", 
                "Когда мясо будет распадаться на волокна при нажатии вилкой, добавьте сливочное масло в соус и перемешайте. Оставьте еще на 10 минут.", 
                "Если соус не достаточно густой, откройте крышу и оставьте в духовке еще минут на 10.", 

                ],
                note: ""
             },
            en: {
                title: "Pot Roast Beef",
                meta:  {
                    time: "300 minutes",
                    servings: "Serves 6"
                  },
                ingredients: [
                "1–1.2 kg beef (chuck, brisket, or shank)", 
                "2 medium onions", 
                "2 medium carrots", 
                "1 large or 2 medium shallots", 
                "3–4 garlic cloves", 
                "500 ml dry red wine (Merlot or Pinot Noir)", 
                "500–600 ml beef broth or water", 
                "50 g butter", 
                "1 bay leaf", 
                "3 sprigs thyme", 
                "1 small sprig rosemary", 
                "Salt, to taste", 

                ],
                instructions: [
                "Cut the beef into large cubes about 5–6 cm in size. Season with salt and leave for at least 40 minutes, covered with plastic wrap.", 
                "Meanwhile, prepare the vegetables. Cut the onions into quarters, slice the carrots into thick rounds, and lightly crush the garlic cloves. Tie the thyme and rosemary together with kitchen string.", 
                "Heat a heavy-bottomed pot or Dutch oven that can go into the oven. Sear the beef pieces so each piece touches the bottom of the pot, cooking until a deep brown crust forms on all sides. The goal is to sear the meat, not to start stewing it.", 
                "Preheat the oven to 140°C using the conventional top and bottom heat setting.", 
                "Remove the beef from the pot. In the same pot, add the onions and sauté for 1–2 minutes, then add the carrots and cook for another 3–4 minutes. Add the garlic and stir.", 
                "Pour in the wine and scrape up all the browned bits from the bottom of the pot — they will add depth of flavor. Bring to a boil and simmer for 2–3 minutes.", 
                "Return the beef to the pot and pour in enough broth so the liquid covers about two-thirds of the meat. Bring to a gentle simmer.", 
                "Cover the pot with a lid and transfer it to the oven for 3–4 hours.", 
                "After 3 hours, check the meat. If it does not fall apart easily when pressed with a fork, increase the oven temperature to 160°C and cook for another hour.", 
                "Once the meat easily separates into fibers when pressed with a fork, add the butter to the sauce and stir. Leave it for another 10 minutes.", 
                "If the sauce is not thick enough, remove the lid and return the pot to the oven for about 10 more minutes.", 

                ],
                note: ""
             }
        },
        "main_dish_stuffed_pepper":  {
            ru: {
                title: "Фаршированный перец",
                meta:  {
                    time: "80 мин",
                    servings: "5-7 порций"
                  },
                ingredients: [
                "5-7 перцев (в зависимости от их размера)", 
                "400 г фарша (говядина+свинина)", 
                "150 г риса2 средние моркови", 
                "2 средние луковицы", 
                "2 ст.л. сметаны", 
                "2 ст.л. томатной пасты", 
                "Соль, перец, паприка, чили перец - по вкусу", 

                ],
                instructions: [
                "Возьмите рис, отмерьте такой же объем воды, и соедините в кастрюле и отправьте вариться на 10 минут. Он должен остаться полуготовым - слегка разварившимся снаружи, но твердым внутри.", 
                "Натрите морковь на крупной терке, лук мелко нарежьте кубиками. Разогрейте сковороду на сильном огне, налейте немного масла и обжарьте овощи до мягкости.", 
                "В большой миске смешайте недоваренный рис, обжаренные овощи, сырой фарш и специи. Хорошо перемешайте.", 
                "У болгарских перцев срежьте основание с хвостиками и удалите семена. Поставьте перцы отверстиями вверх в кастрюлю так, чтобы они стояли устойчиво. Равномерно начините каждый перец подготовленной смесью. Удобнее всего делать это с помощью кондитерского мешка.", 
                "Приготовьте заливку: в отдельной емкости смешайте сметану, томатную пасту, соль и перец. Добавьте немного воды и тщательно перемешайте. Залейте полученную жидкость в кастрюлю между перцами так, чтобы она их обтекала. Затем долейте воды так, чтобы она доходила до верхнего края перцев, но не попадала внутрь.", 
                "Поставьте кастрюлю на максимальный огонь. Доведите до кипения, затем убавьте огонь до слабого кипения и накройте крышкой. Тушите 45 минут до готовности перцев.", 

                ],
                note: ""
             },
            en: {
                title: "Stuffed Pepper",
                meta:  {
                    time: "80 minutes",
                    servings: "Serves 5-7"
                  },
                ingredients: [
                "5–7 bell peppers (depending on size)", 
                "400 g ground meat (beef and pork)", 
                "150 g rice", 
                "2 medium carrots", 
                "2 medium onions", 
                "2 tbsp sour cream", 
                "2 tbsp tomato paste", 
                "Salt, black pepper, paprika, chili pepper — to taste", 

                ],
                instructions: [
                "Measure the rice and add an equal volume of water. Bring to a boil and cook for 10 minutes. The rice should be partially cooked — soft on the outside but still firm inside.", 
                "Grate the carrots coarsely and finely dice the onions. Heat a pan over high heat with a little oil and sauté the vegetables until softened.", 
                "In a large bowl, combine the partially cooked rice, sautéed vegetables, raw ground meat, and spices. Mix thoroughly.", 
                "Cut off the tops of the bell peppers and remove the seeds. Stand the peppers upright in a pot. Fill each pepper evenly with the prepared mixture. A piping bag makes this easier.", 
                "Prepare the sauce: in a separate bowl, mix the sour cream, tomato paste, salt, and pepper. Add a little water and stir well. Pour the mixture into the pot around the peppers so it flows between them. Add additional water until it reaches the top edge of the peppers without getting inside.", 
                "Place the pot over high heat and bring to a boil. Reduce to a gentle simmer, cover with a lid, and cook for 45 minutes until the peppers are tender.", 

                ],
                note: ""
             }
        },
        "side_dish_buckwheat":  {
            ru: {
                title: "Гречка",
                meta:  {
                    time: "40 мин",
                    servings: "2 порции"
                  },
                ingredients: [
                "120 г гречневой крупы", 
"240 мл воды", 
"10 г сливочного масла (по желанию)", 

                ],
                instructions: [
                "Промойте гречку под холодной водой.", 
"Переложите крупу в кастрюлю, добавьте воду.", 
"Доведите до кипения, затем уменьшите огонь до минимума и накройте крышкой.", 
"Варите около 15 минут, пока вода полностью не впитается.", 
"Снимите кастрюлю с огня и оставьте гречку под крышкой ещё на 5–10 минут.", 
"Добавьте сливочное масло по желанию, аккуратно перемешайте и подавайте.", 

                ],
                note: "Гречку также можно приготовить в рисоварке на том же режиме, что и рис, используя пропорцию 1:2."
             },
            en: {
                title: "Buckwheat",
                meta:  {
                    time: "40 minutes",
                    servings: "Serves 2"
                  },
                ingredients: [
                "120 g buckwheat groats", 
"240 ml water", 
"10 g butter (optional)", 

                ],
                instructions: [
                "Rinse the buckwheat under cold running water.", 
"Transfer the buckwheat to a saucepan and add the water.", 
"Bring to a boil, then reduce the heat to low and cover with a lid.", 
"Simmer for about 15 minutes, until all the water has been absorbed.", 
"Remove from the heat and let the buckwheat rest, covered, for another 5–10 minutes.", 
"Add butter if desired, fluff gently, and serve.", 

                ],
                note: "Buckwheat can also be cooked in a rice cooker using the same setting as rice and a 1:2 buckwheat-to-water ratio."
             }
        },

        "side_dish_puree":  {
            ru: {
                title: "Картофельное пюре",
                meta:  {
                    time: "40 мин",
                    servings: "2 порции"
                  },
                ingredients: [
                "500 г картофеля", 
"100 мл молока", 
"30 г сливочного масла", 
"Соль - по вкусу", 

                ],
                instructions: [
                "Очистите картофель и нарежьте некрупными кусочками.", 
"Переложите картофель в кастрюлю, залейте холодной водой.", 
"Доведите до кипения, посолите и варите на среднем огне около 20 минут, до мягкости.", 
"Слейте воду и верните картофель в кастрюлю. Дайте ему немного подсохнуть на слабом огне в течение 30–60 секунд.", 
"Подогрейте молоко, добавьте сливочное масло и перемешайте до его растворения.", 
"Разомните картофель толкушкой, постепенно вливая молоко с маслом, до получения однородного пюре.", 
"Попробуйте и при необходимости добавьте соль. Подавайте горячим.", 

                ],
                note: "Для более нежного и воздушного пюре можно взбить его электрическим венчиком. Не используйте блендер, иначе пюре может стать клейким!"
             },
            en: {
                title: "Potato puree",
                meta:  {
                    time: "40 minutes",
                    servings: "Serves 2"
                  },
                ingredients: [
                "500 g potatoes", 
"100 ml milk", 
"30 g butter", 
"Salt, to taste", 

                ],
                instructions: [
                "Peel the potatoes and cut them into small chunks.", 
"Place the potatoes in a saucepan and cover with cold water.", 
"Bring to a boil, add salt, and cook over medium heat for about 20 minutes, until tender.", 
"Drain the potatoes and return them to the saucepan. Let them dry out slightly over low heat for 30–60 seconds.", 
"Warm the milk, add the butter, and stir until melted.", 
"Mash the potatoes with a potato masher, gradually adding the milk and butter mixture until smooth.", 
"Taste and add more salt if needed. Serve hot.", 

                ],
                note: "For an extra light and fluffy mash, you can whip it with an electric whisk. Avoid using a blender, as it can make the mash gluey!"
             }
        },
        "dessert_banana_bread":  {
            ru: {
                title: "Банановый хлеб",
                meta:  {
                    time: "60 мин",
                    servings: "10 порций"
                  },
                ingredients: [
                "2 средних банана", 
                "2 средних яйца (или 1 большое)", 
                "200 г муки",
                "100 г сахара", 
                "75 г сливочного масла", 
                "1/2 ч.л. соды", 
                "1 пакетик ванилина (1-2 гр)", 
                "Щепотка соли", 

                ],
                instructions: [
                "Разогрейте духовку до 175°C в режиме верхнего и нижнего нагрева.", 
                "Растопите сливочное масло.", 
                "Разомните бананы вилкой.", 
                "Добавьте масло к бананам и перемешайте.", 
                "Добавьте соду, соль, сахар, ванилин и яйцо, перемешайте.", 
                "Просейте муку и добавьте в тесто, перемешайте до однородной консистенции.", 
                "Застелите форму для выпечки пергаментом, вылейте тесто и слегка постучите формой по столу, чтобы выпустить пузырьки воздуха.", 
                "Поставьте форму в разогретую духовку на 10 минут.", 
                "Сделайте на поверхности кекса продольный разрез, отступив 2-3 см от края - это поможет кексу красиво раскрыться при выпекании.", 
                "Выпекайте еще 35 минут, готовность проверьте деревянной зубочисткой - она должна быть сухой.", 

                ],
                note: ""
             },
            en: {
                title: "Banana Bread",
                meta:  {
                    time: "60 min",
                    servings: "Serves 10"
                  },
                ingredients: [
                "2 medium bananas", 
                "2 medium eggs (or 1 large egg)", 
                "200 g flour", 
                "100 g sugar", 
                "75 g butter", 
                "1/2 tsp baking soda", 
                "1 sachet of vanilla (1-2 g)", 
                "A pinch of salt", 

                ],
                instructions: [
                "Preheat the oven to 175°C using conventional top-and-bottom heat.", 
                "Melt the butter.", 
                "Mash the bananas with a fork.", 
                "Add the butter to the bananas and mix well.", 
                "Add the baking soda, salt, sugar, vanilla, and egg, then stir to combine.", 
                "Sift the flour and fold it into the batter, mixing until nearly smooth.", 
                "Line a baking tin with parchment paper, pour in the batter, and gently tap the tin on the counter to release air bubbles.", 
                "Place the tin in the preheated oven and bake for 10 minutes.", 
                "Make a lengthwise slit on the surface of the cake, 2-3 cm from the edge — this helps the cake open neatly while baking.", 
                "Continue baking for a further 35 minutes, check for doneness with a wooden toothpick - it should be dry.", 

                ],
                note: ""
             }
        },
        "dessert_bese":  {
            ru: {
                title: "Безе",
                meta:  {
                    time: "130 мин",
                    servings: "10 порций"
                  },
                ingredients: [
                "2 яйца (понадобится только белок ~60 г)", 
                "120 г сахара", 
                "Щепотка соли", 

                ],
                instructions: [
                "Тщательно обезжирьте и высушите миску, в которой будете взбивать белки.", 
                "Аккуратно отделите белки от желтков (рекомендуется делать это над отдельной чашкой для каждого яйца, чтобы в белки не попала ни капли желтка).", 
                "Добавьте к белкам щепотку соли и начните взбивать на минимальной скорости до появления белой пены.", 
                "Увеличьте скорость до максимальной и продолжайте взбивать до тех пор, пока от венчика не начнет оставаться четкий след.", 
                "Затем постепенно всыпьте сахар, продолжая взбивать до устойчивых пиков (при поднятии венчика пик из белка должен сохранять форму и не оседать).", 
                "Застелите противень (или, лучше, решетку) бумагой для выпечки.", 
                "Разогрейте духовку до 95°C - безе нужно не испечь, а высушить.", 
                "Выложите безе на бумагу с помощью двух ложек или кондитерского мешка и поместите в духовку.", 
                "Точное время приготовления безе в духовке указать невозможно, так как оно зависит от размера безе (чем они больше, тем дольше сушка) и желаемой текстуры (чем суше вы хотите получить безе, тем больше времени потребуется). Начинать проверять готовность можно через 1,5–2 часа.", 

                ],
                note: "Чтобы точно рассчитать количество сахара, взвесьте белки и возьмите сахар в пропорции 1:2 (например, на 100 г белков потребуется 200 г сахара). Если среди ваших гостей есть поклонники разных видов безе - одни любят с тянучкой внутри, а другие полностью сухие, - вы можете сделать одну партию безе чуть меньше и достать их позже (для сухих), а другую - крупнее и вынуть пораньше (для мягких)."
             },
            en: {
                title: "Meringue",
                meta:  {
                    time: "130 min",
                    servings: "Serves 10"
                  },
                ingredients: [
                "2 eggs (whites only ~60 г)", 
                "120 g sugar", 
                "A pinch of salt", 

                ],
                instructions: [
                "Thoroughly degrease and dry the bowl you will use for whipping the egg whites.", 
                "Carefully separate the whites from the yolks (it is advisable to do this over a separate cup for each egg to ensure that not a drop of yolk enters the whites).", 
                "Add a pinch of salt to the whites and begin whisking at the lowest speed until a light white foam forms.", 
                "Increase the speed to maximum and continue whisking until the whisk leaves a distinct trace.", 
                "Gradually add the sugar while continuing to whisk until stiff, stable peaks form (when lifting the whisk, the peak should hold its shape without collapsing).", 
                "Line a baking tray (or preferably a rack) with baking parchment.", 
                "Preheat the oven to 95°C — the meringues should dry rather than bake.", 
                "Spoon or pipe the meringue onto the parchment using two spoons or a piping bag, then place in the oven.", 
                "The exact drying time cannot be specified, as it depends on the size of the meringues (larger ones require longer drying) and the desired texture (the drier the result, the longer the drying). Begin checking for readiness after 1.5–2 hours.", 

                ],
                note: "To calculate the precise amount of sugar, weigh the egg whites and use a ratio of 1:2 (for example, 100 g of egg whites requires 200 g of sugar). If your guests prefer different meringue textures - some with a soft, chewy centre and others fully crisp - you may pipe one batch smaller and remove it later (for a drier finish), and another batch larger and take it out earlier (for a softer centre)."
             }
        },
        "dessert_pancake_cake":  {
            ru: {
                title: "Блинный торт",
                meta:  {
                    time: "240 мин",
                    servings: "8 порций"
                  },
                ingredients: [
                "Для блинов:", 
                "4 яйца", 
                "80 г сахара", 
                "600 мл молока", 
                "250 г муки", 
                "180 мл кипятка", 
                "4 ст.л. растительного масла", 
                "Щепотка соли", 
                "Подсолнечное масло, чтобы периодически смазывать сковородку", 
                "Сливочное масло, чтобы смазавать готовый блин", 
                "Для начинки:", 
                "500 г свежей клубники", 
                "700 г творожного сыра", 
                "140 г холодных 33% сливок", 
                "100 г сахарной пудры", 
                "Ягоды и листики мяты для украшения", 

                ],
                instructions: [
                "Начните с приготовления блинов. Взбейте яйца с сахаром и солью, затем добавьте половину молока.", 
                "Постепенно всыпьте муку, тщательно перемешивая, чтобы не осталось комочков.", 
                "Влейте оставшееся молоко и снова перемешайте до однородности.", 
                "Помешивая массу, тонкой струйкой влейте крутой кипяток, добавьте растительное масло, еще раз перемешайте и оставьте тесто на 20-30 минут при комнатной температуре.", 
                "Выпекайте блины на среднем огне, слегка смазав сковороду растительным маслом перед первым блином.", 
                "Переворачивайте блины с помощью силиконовой лопатки.", 
                "Готовые блины смазывайте сливочным маслом, складывайте стопкой и накрывайте полотенцем, чтобы они оставались мягкими.", 
                "Перейдите к приготовлению крема. Вмешайте сахарную пудру в творожный сыр до однородности.", 
                "Взбейте сливки до устойчивых пиков, затем аккуратно вмешайте в них творожный сыр с сахарной пудрой.", 
                "Нарежьте клубнику тонкими пластинками вдоль.", 
                "Подготовьте кондитерское кольцо, соответствующее диаметру блинов. Чтобы сформировать красивые стенки торта, выложите блины следующим образом: поместите блин внутрь кольца так, чтобы центральная часть блина закрывала кондитерское кольцо, а края свешивались наружу. Следующий блин уложите внахлест, постепенно закрывая внутреннюю поверхность кольца. Края блинов, свисающие наружу, позже закроют верх торта.", 
                "На дно (поверх блинов, которые формируют стенки) выложите один целый блин. Смажьте его тонким слоем крема и выложите слой клубничных пластинок.", 
                "Повторяйте слои: блин, крем, клубника - пока не закончатся ингредиенты или не будет заполнено кольцо.", 
                "Заверните свисающие края блинов наверх торта, формируя аккуратное покрытие.", 
                "Сверху положите красивый блин - он станет основой для украшения.", 
                "Украсьте поверхность по желанию. Торт готов к подаче сразу после сборки.", 

                ],
                note: "Возьмите две сковородки и подружку, тогда время готовки снизится с 4 часов до 1,5."
             },
            en: {
                title: "Pancake Cake",
                meta:  {
                    time: "240 minutes",
                    servings: "Serves 8"
                  },
                ingredients: [
                "For the pancakes:", 
                "4 eggs", 
                "80 g sugar", 
                "600 ml milk", 
                "250 g flour", 
                "180 ml boiling water", 
                "4 tbsp vegetable oil", 
                "A pinch of salt", 
                "Sunflower oil, for greasing the pan as needed", 
                "Butter, for brushing the finished pancakes", 
                "For the filling:", 
                "500 g fresh strawberries", 
                "700 g cream cheese", 
                "140 g cold 33% cream", 
                "100 g icing sugar", 
                "Berries and mint leaves, for decoration", 

                ],
                instructions: [
                "Begin by preparing the pancakes. Whisk the eggs with the sugar and salt, then add half of the milk.", 
                "Gradually add the flour, mixing thoroughly until no lumps remain.", 
                "Pour in the remaining milk and stir until smooth.", 
                "While stirring, slowly stream in the boiling water. Add the vegetable oil, mix again, and let the batter rest for 20–30 minutes at room temperature.", 
                "Cook the pancakes over medium heat, lightly greasing the pan before the first pancake.", 
                "Flip using a silicone spatula.", 
                "Brush the finished pancakes with butter, stack them, and cover with a towel to keep them soft.", 
                "Prepare the cream. Mix the icing sugar into the cream cheese until smooth.", 
                "Whip the cream to stiff peaks, then gently fold it into the cream cheese mixture.", 
                "Slice the strawberries lengthwise into thin pieces.", 
                "Prepare a pastry ring matching the diameter of the pancakes. To create neat sides, place a pancake inside the ring so that the centre covers the base and the edges hang over. Overlap additional pancakes until the inner wall of the ring is lined. The overhanging edges will later cover the top.", 
                "Place one whole pancake on the bottom. Spread a thin layer of cream and add a layer of strawberries.", 
                "Repeat the layers: pancake, cream, strawberries, until the ring is filled or the ingredients are used up.", 
                "Fold the overhanging pancake edges over the top to seal the cake.", 
                "Finish with a smooth pancake on top as the base for decoration.", 
                "Decorate as desired. The cake may be served immediately.", 

                ],
                note: "Use two frying pans and a helpful friend, this way the preparation time shrinks from four hours to about one and a half."
             }
        },
        "dessert_brioche":  {
            ru: {
                title: "Бриошь",
                meta:  {
                    time: "80+780 мин",
                    servings: "8-10 порций"
                  },
                ingredients: [
                "500 г сильной муки (не менее 12 г белка на 100 г)", 
"245 мл молока", 
"7 г сухих дрожжей (или 21 г свежих)", 
"100 г сахара", 
"2 яйца", 
"1 желток для смазывания", 
"1 ст.л. 15-20% сливок", 
"1/2 ч.л. соли", 
"1-2 г ванилина", 
"80 г сливочного масла (мягкого, комнатной температуры)", 

                ],
                instructions: [
                "Приготовьте заварку. В кастрюльке смешайте 125 мл молока и 25 г муки. На медленном огне доведите до загущения, постоянно помешивая. Полностью остудите.", 
"Приготовьте опару. Соедините 120 мл теплого молока, дрожжи и 80 г муки. Добавьте всю остывшую заварку. Перемешайте и оставьте до вспучивания. Опара должна получиться очень густой, как тесто на оладьи.", 
"В отдельной миске размешайте яйца с сахаром и ванилью. Добавьте подошедшую опару и перемешайте.", 
"Просейте 300 г муки вместе с солью. Постепенно введите эту смесь в жидкую основу, замешивая тесто. Если тесто слишком жидкое, добавьте еще муки.", 
"Когда тесто начнет собираться в ком, начинайте добавлять мягкое сливочное масло (не растопленное, а именно мягкое). Продолжайте вымешивать тесто 12-15 минут до гладкости и эластичности.", 
"Накройте тесто и дайте ему отдохнуть 20-30 минут в тепле без сквозняков. Затем переложите тесто в холодильник на 8 часов.", 
"Достаньте тесто из холодильника и оставьте его на 1,5-2 часа согреваться.Затем обомните тесто и разделите его на 8-10 частей. Скатайте шарики, поместите их в форму для запекания и накройте пленкой. Дайте отдохнуть еще 1,5-2 часа.", 
"Смажьте верх булочек желтком, смешанным со сливками. Выпекайте при температуре 180 градусов до золотистого цвета и сухой деревянной шпажки. Время выпекания зависит от размера форм, обычно 20-25 минут.", 

                ],
                note: "Если верхушки уже достигли желаемого цвета, но внутри они еще не готовы - накройте булочки фольгой."
             },
            en: {
                title: "Brioche",
                meta:  {
                    time: "80+780 minutes",
                    servings: "Serves 8-10"
                  },
                ingredients: [
                "500 g strong flour (at least 12g protein per 100g)", 
"245 ml milk", 
"7 g instant dry yeast (or 21 g fresh yeast)", 
"100 g sugar", 
"2 eggs", 
"1 egg yolk for brushing", 
"1 tbsp 15–20% cream", 
"1/2 tsp salt", 
"1–2 g vanillin (or 1 tsp vanilla extract)", 
"80 g unsalted butter (softened, room temperature)", 

                ],
                instructions: [
                "Make the tangzhong (flour roux). In a small saucepan, mix 125 ml of milk with 25 g of flour. Cook over low heat, stirring constantly, until thickened. Let it cool completely.", 
"Make the preferment. Combine 120 ml of warm milk, the yeast, and 80 g of flour. Add the cooled tangzhong. Mix and let it sit until bubbly and puffed. The preferment should be very thick — like a pancake batter consistency.", 
"In a separate bowl, whisk the eggs with the sugar and vanillin. Add the risen preferment and mix.", 
"Sift 300 g of flour together with the salt. Gradually add this mixture to the wet ingredients while mixing the dough. If the dough is too wet, add a little more flour.", 
"Once the dough starts coming together, begin adding the softened butter (not melted — just soft). Keep kneading the dough for 12–15 minutes until smooth and elastic.", 
"Cover the dough and let it rest for 20–30 minutes in a warm place away from drafts. Then transfer the dough to the fridge for 8 hours.", 
"Take the dough out of the fridge and let it sit for 1.5–2 hours to warm up.", 
"Punch down the dough and divide it into 8–10 pieces. Roll them into balls, place them into a baking dish, and cover with plastic wrap. Let them rest for another 1.5–2 hours.", 
"Brush the tops of the buns with the egg yolk mixed with cream. Bake at 180°C (350°F) until golden brown and a wooden skewer comes out clean. Baking time depends on the size of the pan — usually 20–25 minutes.", 

                ],
                note: "If the tops have reached the desired color but the insides aren't fully baked yet — cover the buns with foil."
             }
        },
        "dessert_grapefruit_jelly":  {
            ru: {
                title: "Грейпфрутовое желе",
                meta:  {
                    time: "180 мин",
                    servings: "1-2 порции"
                  },
                ingredients: [
                "1 грейпфрут", 
                "2 столовые ложки сахара", 
                "130 мл воды", 
                "10 г желатина", 

                ],
                instructions: [
                "Тщательно вымойте и обсушите грейпфрут.", 
                "Разрежьте его пополам.", 
                "Аккуратно извлеките мякоть, не повреждая кожуру. Промойте половинки и обсушите их бумажным полотенцем.", 
                "Очистите мякоть от косточек и перепонок между дольками и поместите мякоть грейпфрута в блендер.", 
                "Измельчите и процедите сок через мелкое сито или марлю.", 
                "В кастрюльке смешайте воду, желатин и сахар. Нагрейте примерно до 60°C или следуйте инструкции на упаковке желатина. Добавьте сок грейпфрута, хорошо перемешайте и разлейте смесь по половинкам грейпфрута.", 
                "Поставьте половинки грейпфрута на стаканы и уберите в холодильник до полного застывания.", 

                ],
                note: ""
             },
            en: {
                title: "Grapefruit Jelly",
                meta:  {
                    time: "240 minutes",
                    servings: "Serves 12"
                  },
                ingredients: [
                "1 grapefruit", 
                "2 tbsp sugar", 
                "130 ml water", 
                "10 g gelatin", 

                ],
                instructions: [
                "Wash and dry the grapefruit thoroughly.", 
                "Cut it in half.", 
                "Carefully remove the pulp without damaging the peel. Rinse the shells and pat them dry with a paper towel.", 
                "Remove seeds and membranes from the pulp, then place it in a blender.", 
                "Blend and strain the juice through a fine sieve or cheesecloth.", 
                "In a small saucepan, combine the water, gelatin, and sugar. Heat gently to about 60°C, or according to the gelatin package instructions. Add the grapefruit juice, stir well, and pour the mixture into the grapefruit shells.", 
                "Set the filled halves on glasses for stability and refrigerate until fully set.", 

                ],
                note: ""
             }
        },
        "dessert_grapefruit_cake":  {
            ru: {
                title: "Грейпфрутовый торт",
                meta:  {
                    time: "180 мин",
                    servings: "12 порций"
                  },
                ingredients: [
                "Для торта:",
                "100 г сливочного масла", 
                "1 большой грейпфрут", 
                "200 мл молока", 
                "3 яйца", 
                "350 г сахара", 
                "350 г муки", 
                "10 г разрыхлителя", 
                "Для украшения:",
                "250 мл сливок 33%", 
                "25 г сахарной пудры", 
                "Загуститель для сливок (по инструкции)", 

                ],
                instructions: [
                "Начните с теста. Разогрейте духовку до 180°C в режиме верхнего и нижнего нагрева. Охладите венчик и миску для взбивания в морозилке или холодильнике, а сливки оставьте в холодильнике.", 
                "Тщательно вымойте грейпфрут и натрите цедру. Можно отложить одну дольку и нарезать ее на 12 кусочков для последующего украшения торта.", 
                "Очистите грейпфрут, удалите косточки и перепонки между дольками. Слегка отожмите немного сока и положите мякоть в миску, сохранив сок для сиропа.", 
                "Добавьте к мякоти грейпфрута 150 г сахара и цедру, затем пробейте погружным блендером до однородности.", 
                "Добавьте растопленное сливочное масло, яйца и молоко, перемешайте блендером до объединения.", 
                "Постепенно всыпайте муку, смешанную с разрыхлителем, перемешивая после каждого добавления.", 
                "Вылейте тесто в форму для выпечки, застеленную пергаментом, и выпекайте 40 минут.", 
                "Для сиропа смешайте в кастрюльке отложенный сок грейпфрута и сахар. Доведите до кипения на среднем огне, периодически помешивая.", 
                "Когда бисквит остынет, проткните его зубочисткой и полейте остывшим сиропом, давая ему пропитаться.", 
                "Перейдите к приготовлению крема. Начните взбивать сливки на низкой скорости, затем постепенно добавьте сахарную пудру и загуститель. Увеличьте скорость и взбивайте до устойчивых пиков.", 
                "Выложите крем на торт, затем разделите взбитые сливки на 12 порций. При желании украсьте дольками грейпфрута.", 

                ],
                note: ""
             },
            en: {
                title: "Grapefruit Cake",
                meta:  {
                    time: "180 minutes",
                    servings: "Serves 12"
                  },
                ingredients: [
                "For the cake:", 
                "100 g butter", 
                "1 large grapefruit", 
                "200 ml milk", 
                "3 eggs", 
                "350 g sugar", 
                "350 g flour", 
                "10 g baking powder", 
                "For the decoration:", 
                "250 ml cream (33%)", 
                "25 g icing sugar", 
                "Cream stabiliser (as directed)", 

                ],
                instructions: [
                "Begin with the batter. Preheat the oven to 180°C using conventional top-and-bottom heat. Chill the whisk and mixing bowl in the refrigerator or freezer, and keep the cream refrigerated.", 
                "Wash the grapefruit thoroughly and grate the zest. If desired, reserve one segment and cut it into 12 small pieces for decoration.", 
                "Peel the grapefruit, removing seeds and membranes. Gently squeeze out a little juice and set it aside for the syrup, placing the pulp in a bowl.", 
                "Add 150 g of sugar and the zest to the grapefruit pulp, then blend with an immersion blender until smooth.", 
                "Add the melted butter, eggs, and milk, and blend briefly until combined.", 
                "Gradually add the flour mixed with baking powder, stirring after each addition.", 
                "Pour the batter into a parchment-lined baking tin and bake for about 40 minutes.", 
                "Prepare the syrup by combining the reserved grapefruit juice with sugar in a small saucepan. Bring to a boil over medium heat, stirring occasionally.", 
                "Once the cake has cooled, prick it with a toothpick and pour over the cooled syrup, allowing it to soak in.", 
                "Prepare the cream. Whip the chilled cream at low speed, then gradually add the icing sugar and stabiliser. Increase the speed and whip to stiff peaks.", 
                "Spread the cream over the cake and divide the whipped cream into 12 portions. Decorate as desired, optionally with grapefruit pieces.", 

                ],
                note: ""
             }
        },
        "dessert_cupcake_creamchease_straberry_jam":  {
            ru: {
                title: "Капекейки с клубничной начинкой и крем-чизом",
                meta:  {
                    time: "60 мин",
                    servings: "9 порций"
                  },
                ingredients: [
                "Для капкейков:", 
                "3 яйца", 
                "105 г сахара", 
                "65 г муки", 
                "8 г ванильного сахара",
                "Щепотка соли", 
                "Для начинки:", 
                "100 г замороженной клубники", 
                "10 г сахара", 
                "5 г кукурузного крахмала", 
                "Для крема:", 
                "200 г творожного сыра", 
                "65 г сливочного масла", 
                "55 г сахарной пудры", 
                "2 г ванилина", 

                ],
                instructions: [
                "Начните с начинки, так как ей потребуется больше всего времени для остывания. Разморозьте клубнику, пробейте в блендере и протрите через сито.", 
                "Переложите клубничное пюре в сотейник, добавьте сахар и начните нагревать массу на среднем огне.", 
                "Когда сахар растворится, добавьте крахмал и варите, постоянно помешивая, до загустения.", 
                "Когда масса загустеет, перелейте соус в широкую тарелку, накройте пленкой в контакт и оставьте остывать при комнатной температуре.", 
                "Перейдите к приготовлению маффинов для капкейков. Тщательно обезжирьте и высушите миску, в которой будете взбивать белки.", 
                "Аккуратно отделите белки от желтков (рекомендуется делать это над отдельной чашкой для каждого яйца, чтобы в белки не попала ни капли желтка).", 
                "Добавьте к белкам щепотку соли и начните взбивать на минимальной скорости до появления белой пены.", 
                "Увеличьте скорость до максимальной и продолжайте взбивать до тех пор, пока от венчика не начнет оставаться четкий след.", 
                "Затем постепенно всыпьте половину сахара, продолжая взбивать до устойчивых пиков (при поднятии венчика пик из белка должен сохранять форму и не оседать).", 
                "В другой миске смешайте оставшиеся желтки, вторую половину сахара и ванильный сахар. Взбивайте массу до тех пор, пока она не станет пышной.", 
                "Затем к желтковой массе переложите треть белковой и аккуратно перемешайте силиконовой лопаткой движениями снизу вверх.", 
                "Затем добавьте дважды просеянную муку и снова перемешайте аккуратными движениями снизу вверх.", 
                "Добавьте массу к белкам и снова аккуратно перемешайте.", 
                "Разогрейте духовку до 180°C с нагревом сверху и снизу.", 
                "Распределите тесто по формочкам для маффинов. Лучше внутрь вложить бумажные вкладыши для капкейков - так капкейк не заветрится и будет мягким несколько дней.", 
                "Поставьте маффины в духовку на средний уровень примерно на 12 минут. Ориентируйтесь по своей духовке: когда маффины начнут покрываться золотистым цветом, проверьте готовность деревянной зубочисткой. Если она осталась сухой - маффины готовы.", 
                "Выньте маффины и оставьте их остывать при комнатной температуре, накрыв чистым полотенцем.", 
                "Перейдите к приготовлению крема. Смешайте масло, творожный сыр, сахарную пудру и ванилин в однородную массу.", 
                "Когда начинка и капкейки остынут, сделайте неглубокий надрез по кругу в центре капкейка, снимите получившуюся шапочку, положите внутрь начинку, а затем снова накройте шапочкой.", 
                "Затем с помощью кондитерского мешка выложите крем сверху капкейка. Если основание капкейка будет закрывать бумага, а верх - крем, капкейк останется мягким несколько дней.", 

                ],
                note: "Если хочется, можно использовать вместо клубники малину, но ее стоит взять чуть побольше, так как процент отходов у малины больше. Подойдут и другие ягоды. Или можно вообще не использовать начинку."
             },
            en: {
                title: "Cupcakes with Strawberry Filling and Cream Cheese Frosting",
                meta:  {
                    time: "60 minutes",
                    servings: "Serves 9"
                  },
                ingredients: [
                "For the cupcakes:", 
                "3 eggs", 
                "105 g sugar", 
                "65 g flour", 
                "8 g vanilla sugar",
                "Pinch of salt",
                "For the filling:", 
                "100 g frozen strawberries", 
                "10 g sugar", 
                "5 g cornstarch",
                "For the frosting:", 
                "200 g cream cheese", 
                "65 g butter", 
                "55 g icing sugar", 
                "2 g vanilla", 

                ],
                instructions: [
                "Begin with the filling, as it requires the most time to cool. Thaw the strawberries, blend until smooth, then strain through a sieve.", 
                "Transfer the strawberry purée to a saucepan, add the sugar, and heat over medium.", 
                "Once the sugar has dissolved, add the cornstarch and cook, stirring constantly, until thickened.", 
                "Pour the thickened sauce onto a wide plate, cover with cling film in direct contact, and leave to cool at room temperature.", 
                "Proceed with the cupcakes. Thoroughly degrease and dry the bowl for whipping the egg whites.", 
                "Carefully separate the whites from the yolks (it is best to do this over a separate cup for each egg to avoid any yolk entering the whites).", 
                "Add a pinch of salt to the whites and whisk at low speed until a light foam forms.", 
                "Increase the speed to maximum and whisk until the whisk leaves a distinct trace.", 
                "Gradually add half of the sugar, continuing to whisk until stiff peaks form.", 
                "In a separate bowl, combine the yolks, the remaining sugar, and the vanilla sugar. Whisk until pale and fluffy.", 
                "Gently fold one-third of the whipped whites into the yolk mixture using a silicone spatula, lifting from the bottom upwards.", 
                "Add the twice-sifted flour and fold gently until incorporated.", 
                "Fold the yolk mixture back into the remaining whites, mixing carefully.", 
                "Preheat the oven to 180°C using top-and-bottom heat.", 
                "Divide the batter among muffin moulds. Paper liners are recommended to keep the cupcakes soft for several days.", 
                "Bake on the middle rack for about 12 minutes. Adjust to your oven: once lightly golden, test with a wooden toothpick. If it comes out dry, they are done.", 
                "Remove the cupcakes and allow them to cool at room temperature, covered with a clean towel.", 
                "Prepare the frosting by mixing the butter, cream cheese, icing sugar, and vanilla until smooth.", 
                "Once both filling and cupcakes have cooled, cut a shallow circular cavity in the centre of each cupcake, remove the top, add the filling, and replace the top.", 
                "Pipe the frosting onto the cupcakes using a piping bag. Properly stored, the cupcakes will remain soft for several days.", 

                ],
                note: "If desired, raspberries may be used instead of strawberries, though a slightly larger quantity is recommended due to greater waste. Other berries are also suitable, or the filling may be omitted entirely."
             }
        },
        "dessert_moscow_style_sugar_bun":  {
            ru: {
                title: "Московская плюшка",
                meta:  {
                    time: "300 мин",
                    servings: "6 порций"
                  },
                ingredients: [
                "300-350 г муки", 
                "150 мл молока", 
                "1 яйцо + 1 желок", 
                "60 г сахара + ~ 100 г для начинки", 
                "50 г мягкого сливочного масла + ~ 30 г для начинки", 
                "7 г сухих дрожжей", 
                "1 ст.л. сливок (можно заменить на молоко)", 
                "1 ч.л. соли", 
                "1-2 г ванилина", 

                ],
                instructions: [
                "В теплом молоке растворите дрожжи и 1 ст. л. сахара (около 20 г). Добавьте 2 ст. л. муки (примерно 30 г). Оставьте в тепле на 15 минут, чтобы появилась «шапка».", 
                "В миске смешайте опару, яйцо, оставшийся сахар и ванилин.", 
                "Просейте муку, добавьте соль и перемешайте.", 
                "Постепенно добавляйте просеянную муку, вымешивая тесто.", 
                "Когда тесто соберется в ком, добавьте мягкое сливочное масло и месите около 10 минут, пока тесто не станет гладким и эластичным (оно не должно липнуть к рукам). Советую сначала добавить 300 г муки, замесить тесто, затем добавить масло и снова вымесить. Если тесто окажется слишком жидким, подсыпайте муку по столовой ложке.", 
                "Переложите тесто в миску, слегка смазанную маслом, и смажьте его растительным маслом. Накройте миску пленкой или полотенцем. Убедитесь, что все окна закрыты и нет сквозняка, либо поставьте миску в духовку, нагретую до 30°C. Оставьте тесто на 1,5-2 часа. Оно должно увеличиться вдвое.", 
                "Взвесьте готовое тесто и разделите его на 6 равных частей. Каждую скатайте в шарик и, если позволяет время, выложите на противень, застеленный бумагой для выпечки. Накройте пленкой и полотенцем и оставьте еще на 30-60 минут.", 
                "Подошедшее тесто обомните и раскатайте в прямоугольный пласт толщиной около 4-5 мм.", 
                "Смажьте пласт мягким сливочным маслом и посыпьте сахаром. Сверните в рулет, защипните край, затем сложите рулет пополам швом внутрь. Разрежьте получившийся полурулет со стороны сгиба на 2/3 и выверните разрезанные части наружу, формируя «лепестки». Переложите булочку обратно на бумагу для выпечки и накройте пленкой. Повторите с оставшимся тестом.", 
                "Дайте булочкам отдохнуть 15-20 минут, затем разогрейте духовку до 180°C.", 
                "Перед выпеканием смажьте булочки теплым желтком, смешанным со сливками или молоком.", 
                "Поставьте на нижний уровень духовки жаропрочную емкость с теплой водой, а противень с булочками на средний уровень. Выпекайте 20-25 минут.", 
                "Сразу после духовки смажьте булочки кусочком сливочного масла, накройте пленкой в контакт, а сверху полотенцем. Оставьте до полного остывания.", 

                ],
                note: ""
             },
            en: {
                title: "Moscow Style Sugar Bun",
                meta:  {
                    time: "300 minutes",
                    servings: "Serves 6"
                  },
                ingredients: [
                "300–350 g flour", 
                "150 ml milk", 
                "1 egg + 1 egg yolk", 
                "60 g sugar + ~100 g for the filling", 
                "50 g softened butter + ~30 g for the filling", 
                "7 g dry yeast", 
                "1 tbsp cream (may be substituted with milk)", 
                "1 tsp salt", 
                "1–2 g vanillin", 

                ],
                instructions: [
                "In warm milk, dissolve the yeast and 1 tbsp of sugar (about 20 g). Add 2 tbsp of flour (about 30 g). Leave in a warm place for 15 minutes until a foamy cap forms.", 
                "In a bowl, combine the sponge, the egg, the remaining sugar, and the vanillin.", 
                "Sift the flour, add the salt, and mix.", 
                "Gradually add the sifted flour, kneading into a dough.", 
                "Once the dough comes together, add the softened butter and knead for about 10 minutes until smooth and elastic. The dough should no longer stick to your hands. Tip: start with 300 g of flour, knead, then incorporate the butter. If the dough is too soft, add flour one tablespoon at a time.", 
                "Transfer the dough to a lightly oiled bowl and brush it with a little vegetable oil. Cover with plastic wrap or a towel. Let rise in a draft-free warm place (or in an oven at 30°C) for 1.5–2 hours, until doubled in size.", 
                "Weigh the risen dough and divide into 6 equal portions. Shape each into a ball. If time allows, place on a baking tray lined with parchment, cover, and proof for another 30–60 minutes.", 
                "Gently deflate the dough and roll into a rectangle about 4–5 mm thick.", 
                "Spread with softened butter and sprinkle with sugar. Roll into a log and seal the edge. Fold the log in half seam-side inward. Cut along the fold about two-thirds of the way through and twist the cut sections outward to form the classic shape. Return to the parchment. Repeat with the remaining dough.", 
                "Let the buns rest for 15–20 minutes. Meanwhile, preheat the oven to 180°C.", 
                "Brush the buns with warm egg yolk mixed with cream or milk.", 
                "Place a heatproof dish with warm water on the lower rack of the oven. Bake the buns on the middle rack for 20–25 minutes.", 
                "Immediately after baking, brush the buns with a little butter. Cover with plastic wrap (in contact) and a towel. Leave to cool completely.", 

                ],
                note: ""
             }
        },
        "dessert_napoleon_individual":  {
            ru: {
                title: "Наполеон с малиновым джемом в стаканчике",
                meta:  {
                    time: "180 мин",
                    servings: "9 порций"
                  },
                ingredients: [
                "400 г слоеного теста", 
                "Для заварного крема:", 
                "500 мл молока", 
                "150 г сахара", 
                "100 г масла", 
                "2 яйца", 
                "40 г муки", 
                "10 г ванильного сахара", 
                "Для джема:100 г замороженной малины", 
                "10 г сахара", 
                "5 г крахмала", 

                ],
                instructions: [
                "Начните с крема, так как ему потребуется больше всего времени для остывания. В маленькой кастрюльке взбейте вместе муку, сахар, ванильный сахар и яйца до получения однородной массы.", 
                "Постепенно влейте небольшое количество молока, тщательно взбивая, чтобы удалить комочки.", 
                "Продолжайте добавлять оставшееся молоко, взбивая, пока смесь не станет полностью однородной.", 
                "Поставьте кастрюлю на слабый огонь. Готовьте, постоянно помешивая, особенно по дну, чтобы не образовались комочки.", 
                "Как только заварной крем загустеет и начнет закипать, снимите его с огня.", 
                "Добавьте размягченное сливочное масло в горячий заварной крем и перемешивайте, пока оно полностью не растает.", 
                "Переложите заварной крем в широкую миску, чтобы он быстрее остыл. Накройте пищевой пленкой в контакт.", 
                "Перейдите к приготовлению джема. Разморозьте малину, пробейте в блендере и протрите через сито.", 
                "Переложите малиновое пюре в сотейник, добавьте сахар и начните нагревать массу на среднем огне.", 
                "Когда масса загустеет, перелейте соус в широкую тарелку, накройте пленкой в контакт и оставьте остывать при комнатной температуре.", 
                "Перейдите к приготовлению коржей. Разогрейте духовку до 210°C. Разрежьте готовое слоеное тесто на несколько частей, чуть меньше высоты вашего блендера.", 
                "Выложите слоеное тесто на противень, застеленный бумагой для выпечки.", 
                "Поместите коржи в духовку на 10-12 минут, в зависимости от вашей духовки. Они будут готовы, когда появится золотистая корочка.", 
                "Выньте коржи и положите их на решетку, чтобы они остыли.", 
                "Когда коржи остынут, перебейте их в блендере в крошку.", 
                "Когда крем и джем остынут, можете приступать к сборке десерта.", 
                "На дно стакана выложите немного крема, затем крошку, немного прижмите крошку ложкой, чтобы ее уплотнить.", 
                "Затем крем, джем, крем и снова крошка. Важно выкладывать крем сначала у стенок стаканчика, затем в середине, чтобы джем не мог протечь на нижние слои. Малиновый джем сам по себе имеет яркий вкус, поэтому его нужно значительно меньше, чем заварного крема.", 
                "Повторяйте, пока не останется 1-1,5 см до края стаканчика.", 
                "Последний слой должен быть крошкой от слоеного теста.", 
                "Можете подавать сразу, если любите, чтобы крошка хрустела, либо если любите пропитанный наполеон, подождите не меньше 5 часов.", 

                ],
                note: "Для джема подойдут и другие ягоды или можно вообще не использовать начинку."
             },
            en: {
                title: "Napoleon with Raspberry Jam in a Cup",
                meta:  {
                    time: "180 minutes",
                    servings: "Serves 9"
                  },
                ingredients: [
                "400 g puff pastry", 
                "For the custard cream:", 
                "500 ml milk", 
                "150 g sugar", 
                "100 g butter", 
                "2 eggs", 
                "40 g flour", 
                "10 g vanilla sugar", 
                "For the jam:", 
                "100 g frozen raspberries", 
                "10 g sugar", 
                "5 g corn starch", 

                ],
                instructions: [
                "Begin with the custard cream, as it requires the most time to cool. In a small saucepan, whisk together the flour, sugar, vanilla sugar, and eggs until smooth.", 
                "Gradually pour in a small amount of the milk, whisking thoroughly to remove any lumps.", 
                "Add the remaining milk, whisking until the mixture is completely smooth.", 
                "Place the saucepan over low heat. Cook, stirring constantly, especially along the bottom, to prevent lumps.", 
                "As soon as the custard thickens and begins to boil, remove it from the heat.", 
                "Add the softened butter to the hot custard and stir until fully melted and incorporated.", 
                "Transfer the custard to a wide bowl to cool more quickly. Cover with cling film in direct contact.", 
                "Prepare the jam. Thaw the raspberries, blend until smooth, then strain through a sieve.", 
                "Transfer the raspberry purée to a saucepan, add the sugar, and heat over medium.", 
                "Once thickened, pour the jam onto a wide plate, cover with cling film in contact, and leave to cool at room temperature.", 
                "Prepare the pastry layers. Preheat the oven to 210°C. Cut the puff pastry into several pieces slightly smaller than the height of your blender.", 
                "Place the pastry on a baking tray lined with parchment paper.", 
                "Bake for 10-12 minutes, depending on your oven, until golden.", 
                "Remove and allow the pastry to cool on a rack.", 
                "Once cooled, pulse the pastry in a blender into coarse crumbs.", 
                "When the custard and jam have cooled, assemble the dessert.", 
                "Spoon a layer of custard into the bottom of each glass, followed by a layer of crumbs. Lightly press the crumbs with a spoon.", 
                "Continue layering: custard, jam, custard, and crumbs. Spread the custard along the sides of the glass first, then add the jam in the centre to prevent it from seeping downward. As raspberry jam has a pronounced flavour, use less jam than custard.", 
                "Repeat until 1-1.5 cm remains to the rim.", 
                "Finish with a layer of puff pastry crumbs.", 
                "Serve immediately for a crisp texture, or chill for at least 5 hours for a softened, infused dessert.", 

                ],
                note: "Other berries may be used for the jam, or the filling may be omitted entirely."
             }
        },
        "dessert_panna_cotta":  {
            ru: {
                title: "Панна-котта c клубничным джемом",
                meta:  {
                    time: "240 мин",
                    servings: "4 порций"
                  },
                ingredients: [
                "Для панна-котты:", 
                "300 г 20% сливок", 
                "100 г молока", 
                "50 г сахара", 
                "50 г воды", 
                "10 г желатина", 
                "Для джема:", 
                "250 г замороженной клубники", 
                "30 г сахарной пудры", 
                "5 г крахмала", 

                ],
                instructions: [
                "Замочите желатин в холодной воде.", 
                "В кастрюле смешайте сливки, молоко, сахар и ванильный сахар и доведите до 70°С. Снимите кастрюлю с плиты.", 
                "Добавьте размягченный желатин в горячую смесь и перемешайте до полного растворения.", 
                "Разлейте кремовую смесь по порционным формочкам. Удобно сначала взвесить смесь и разделить ее на количество порций, исходя из размера используемой посуды.", 
                "Дайте ей немного остыть при комнатной температуре, затем поставьте в холодильник на 2 часа.",
                "Затем измельчите клубнику, процедите ее через сито в кастрюлю и добавьте сахарную пудру.",
                "Подогрейте смесь, пока она слегка не загустеет, затем остудите до комнатной температуры.", 
                "Взвесьте клубничную массу, разделите ее на равные порции и вылейте поверх застывшего слоя крема.", 
                "Поставьте в холодильник еще на 2 часа до полного застывания. ", 

                ],
                note: ""
             },
            en: {
                title: "Panna Cotta with Strawberry Jam",
                meta:  {
                    time: "240 minutes",
                    servings: "Serves 4"
                  },
                ingredients: [
                "For the panna cotta:", 
                "300 g 20% cream", 
                "100 g milk", 
                "50 g sugar", 
                "50 g water", 
                "10 g gelatin", 
                "For the jam:", 
                "250 g frozen strawberries", 
                "30 g icing sugar", 
                "5 g starch", 

                ],
                instructions: [
                "Soak the gelatin in cold water and leave it to bloom.", 
                "In a saucepan, combine the cream, milk, sugar, and (optionally) vanilla sugar, then heat gently to about 70°C. Remove from the heat.", 
                "Add the softened gelatin to the hot mixture and stir until completely dissolved.", 
                "Pour the mixture into serving moulds. For precision, you may weigh the mixture and divide it evenly according to the number of portions.", 
                "Allow it to cool slightly at room temperature, then refrigerate for about 2 hours.", 
                "Prepare the jam by blending the strawberries and straining the purée into a saucepan. Add the icing sugar.", 
                "Heat the mixture gently until slightly thickened, then cool to room temperature.", 
                "Divide the strawberry layer evenly and pour it over the chilled panna cotta.", 
                "Return to the refrigerator for a further 2 hours, or until fully set.", 

                ],
                note: ""
             }
        },
        "dessert_paskha":  {
            ru: {
                title: "Пасха",
                meta:  {
                    time: "45+720 мин",
                    servings: "12 порций"
                  },
                ingredients: [
                "450 г творога сухого 9%", 
"130 г сливочного масла 82% (мягкого, комнатной температуры)", 
"80 г греческого йогурта без добавок", 
"70 г сахара (или чуть меньше, если не любите сладко)", 
"10 г ванильного сахара", 
"1 ч.л. без горки цедры апельсина", 

                ],
                instructions: [
                "Протрите творог через сито дважды. Это критично для нерассыпчатой текстуры.", 
"Взбейте сливочное масло с сахаром и ванильным сахаром до кремообразного состояния.", 
"Добавьте греческий йогурт и перемешайте.", 
"Добавьте апельсиновую цедру. Берите только желтый слой, без белой горькой части.", 
"Соедините масляную смесь с творогом и вымешивайте 3-4 минуты до полной однородности и блеска. Масса должна стать похожей на густой крем.", 
"Выложите массу в марлю, помещенную в пасочницу. Сверху поставьте груз весом 0.7-1 кг.", 
"Уберите в холодильник на 12 часов. Не держите дольше, иначе пасха станет суше.", 
"Переверните пасху на тарелку и снимите марлю.", 

                ],
                note: "Для более насыщенного вкуса можно добавить изюм или цукаты после замачивания. Пасху лучше готовить в классической деревянной пасочнице, но подойдет пластиковая пасочница или обычный дуршлаг."
             },
            en: {
                title: "Russian Easter Paskha",
                meta:  {
                    time: "45+720 minutes",
                    servings: "Serves 12"
                  },
                ingredients: [
                "450 g dry curd cottage cheese (9% fat)", 
"130 g unsalted butter (82% fat, softened, room temperature)", 
"80 g plain Greek yogurt", 
"70 g sugar (or a little less if you don’t like it too sweet)", 
"10 g vanilla sugar", 
"1 tsp orange zest (lightly packed, no heaping)", 

                ],
                instructions: [
                "Press the cottage cheese through a sieve twice. This is key to getting a non-crumbly texture.", 
"Beat the butter with the sugar and vanilla sugar until creamy and smooth.", 
"Add the Greek yogurt and mix it in.", 
"Add the orange zest. Use only the orange part, not the white bitter pith underneath.", 
"Combine the butter mixture with the cottage cheese and mix for 3–4 minutes until completely smooth and glossy. The mixture should look like a thick cream.", 
"Line a traditional Easter cheese mold (passochnitsa) with cheesecloth and spoon the mixture in. Place a weight of about 0.7–1 kg on top.", 
"Refrigerate for 12 hours. Don’t leave it longer than that, or the Easter cheese will become dry.", 
"Flip the Easter cheese onto a plate and remove the cheesecloth.", 

                ],
                note: "For a richer flavor, you can add soaked raisins or candied fruit. This dish is best made in a classic wooden Easter cheese mold, but a plastic one or a regular colander will also work."
             }
        },
        "dessert_plum_pie":  {
            ru: {
                title: "Пирог со сливой",
                meta:  {
                    time: "60 мин",
                    servings: "8 порции"
                  },
                ingredients: [
                "3 срдених яйца", 
"200 г сметаны (20-25%, можно заменить на греческий йогурт)", 
"120 г сахара", 
"200 г муки", 
"10 г разрыхлителя", 
"1 лимон (или 3 ст.л. лимонного сока)", 
"400 г слив (без косточек, можно замороженных)", 
"Щепотка соли", 

                ],
                instructions: [
                "В миске смешайте сметану (или йогурт) с сахаром до однородности.", 
"Добавьте яйца и взбейте венчиком до гладкости.", 
"Натрите цедру с одного лимона и выжмите сок. Добавьте их в тесто. (Или просто влейте 3 ст.л. лимонного сока.)", 
"В отдельной миске соедините муку с разрыхлителем.", 
"Всыпьте мучную смесь в жидкую основу и перемешайте до однородного теста.", 
"Добавьте щепотку соли и еще раз перемешайте.", 
"Вылейте тесто в форму, смазанную растительным маслом или застеленную бумагой для выпечки.", 
"Сверху выложите сливы (замороженные размораживать не нужно), слегка вдавив их в тесто.", 
"Выпекайте при 180 °С около 45 минут, до сухой зубочистки.", 

                ],
                note: "Если сливы свежие, часть из них можно нарезать средними кусочками и вмешать в тесто, а оставшиеся красиво выложить сверху."
             },
            en: {
                title: "Plum Cake",
                meta:  {
                    time: "60 minutes",
                    servings: "Serves 8"
                  },
                ingredients: [
                "3 eggs", 
"200 g sour cream (20–25% or greek yogurt)", 
"120 g sugar", 
"200 g all-purpose flour", 
"10 g baking powder", 
"1 lemon (or 3 tbsp lemon juice)", 
"400 g plums, pitted (frozen is fine)", 
"A pinch of salt", 

                ],
                instructions: [
                "In a bowl, mix the sour cream and sugar until well combined.", 
"Add the eggs and whisk until smooth.", 
"Zest the lemon and squeeze the juice. Add both to the batter. (Alternatively, just add 3 tbsp of lemon juice.)", 
"In a separate bowl, combine the flour and baking powder.", 
"Add the flour mixture to the wet ingredients and stir until a smooth batter forms.", 
"Add a pinch of salt and mix again.", 
"Pour the batter into a pan greased with vegetable oil or cover a pan with a baking paper.", 
"Arrange the plums on top, gently pressing them into the batter (frozen plums do not need to be thawed).", 
"Bake at 180°C for about 45 minutes, until a wooden toothpick inserted in the center comes out clean.", 

                ],
                note: "If using fresh plums, chop some of them into medium-sized pieces and fold them into the batter. Arrange the remaining plums neatly on top."
             }
        },
        "dessert_profiterol":  {
            ru: {
                title: "Профитроли с заварным кремом",
                meta:  {
                    time: "150 мин",
                    servings: "15 порций"
                  },
                ingredients: [
                "Для теста:", 
                "150 г муки", 
                "250 г воды", 
                "100 г сливочного масла", 
                "4–6 штук яиц (в зависимости от размера)", 
                "1 щепотка соли", 
                "5 г сахарной пудры (для посыпки)", 
                "Для крема:", 
                "500 мл молока", 
                "2 яйца", 
                "50 г крахмала (или 40 г муки)", 
                "150 г сахара", 
                "100 г сливочного масла", 
                "10 г ванильного сахара", 

                ],
                instructions: [
                "Начните с теста. Налейте воду в кастрюлю, добавьте сливочное масло и соль, доведите до кипения, помешивая, пока масло не растает.", 
                "Всыпьте сразу всю муку и перемешивайте, пока не исчезнут комочки.", 
                "Варите тесто на слабом огне около 3 минут, постоянно помешивая, затем снимите с огня и дайте немного остыть, примерно до 70°C.", 
                "Добавляйте яйца по одному, тщательно вымешивая после каждого до получения однородной массы. Первые 3 яйца вмешивайте без сомнений; начиная с 4-го ориентируйтесь по консистенции. Тесто должно падать с лопатки широкой гладкой лентой, не разрываясь, а образовавшиеся пики медленно оседать. Если тесто слишком густое и не стекает, продолжайте добавлять яйца, пока не достигнете нужной консистенции.", 
                "Разогрейте духовку до 200°C. Переложите тесто в кондитерский мешок с насадкой или в бумажный корнетик с отрезанным кончиком.", 
                "Выпекайте профитроли при 200°C в течение 15 минут, затем уменьшите температуру до 180°C и выпекайте еще 20 минут. Не открывайте духовку первые 15 минут.", 
                "Перейдите к приготовлению крема. В небольшой кастрюльке венчиком взбейте муку, сахар, ванильный сахар и яйца до однородности.", 
                "Постепенно влейте небольшое количество молока, тщательно взбивая, чтобы не было комочков.", 
                "Продолжайте вливать оставшееся молоко, взбивая смесь до полной однородности.", 
                "Поставьте кастрюльку на слабый огонь. Варите, постоянно помешивая, особенно по дну, чтобы не образовались комочки.", 
                "Как только крем загустеет и начнет закипать, снимите его с огня.", 
                "Добавьте размягченное сливочное масло в горячий крем и мешайте, пока оно полностью не растает и не вмешается.", 
                "Переложите крем в широкую миску для более быстрого остывания. Накройте пищевой пленкой «в контакт», чтобы не образовалась корочка. Дайте остыть в течение 2–3 часов.", 
                "Наполните профитроли кремом: либо разрежьте их, отсадите крем и накройте верхушками, либо сделайте маленькое отверстие и отсадите начинку внутрь.", 

                ],
                note: ""
             },
            en: {
                title: "Profiteroles with custard cream",
                meta:  {
                    time: "150 minutes",
                    servings: "Serves 15"
                  },
                ingredients: [
                "For the choux pastry:", 
                "150 g flour", 
                "250 g water", 
                "100 g butter", 
                "4–6 eggs (depending on size)", 
                "A pinch of salt", 
                "5 g icing sugar (for dusting)", 
                "For the cream:", 
                "500 ml milk", 
                "2 eggs", 
                "50 g starch (or 40 g flour)", 
                "150 g sugar", 
                "100 g butter", 
                "10 g vanilla sugar", 

                ],
                instructions: [
                "Begin with the choux pastry. Pour the water into a saucepan, add the butter and salt, and bring to a boil, stirring until the butter has melted.", 
                "Add all the flour at once and stir vigorously until the mixture becomes smooth and free of lumps.", 
                "Cook the dough over low heat for about 3 minutes, stirring constantly. Remove from the heat and allow it to cool slightly, to approximately 70°C.", 
                "Add the eggs one at a time, mixing thoroughly after each addition until fully incorporated. Add the first three eggs without hesitation; from the fourth onward, judge by consistency. The dough should fall from the spatula in a thick, smooth ribbon without breaking, and any peaks should slowly settle. If the dough is too stiff, continue adding eggs until the desired texture is achieved.", 
                "Preheat the oven to 200°C. Transfer the dough to a piping bag fitted with a nozzle, or to a paper cone with the tip cut off.", 
                "Bake the profiteroles at 200°C for 15 minutes, then reduce the temperature to 180°C and bake for a further 20 minutes. Do not open the oven during the first 15 minutes.", 
                "Prepare the cream. In a small saucepan, whisk together the flour (or starch), sugar, vanilla sugar, and eggs until smooth.", 
                "Gradually pour in a small portion of the milk, whisking carefully to avoid lumps.", 
                "Add the remaining milk, whisking until completely smooth.", 
                "Place the saucepan over low heat and cook, stirring constantly, especially along the bottom, until thickened.", 
                "As soon as the cream thickens and begins to boil, remove it from the heat.", 
                "Add the softened butter to the hot cream and stir until fully melted and incorporated.", 
                "Transfer the cream to a wide bowl to cool more quickly. Cover with cling film in direct contact to prevent a skin from forming. Allow to cool for 2–3 hours.", 
                "Fill the profiteroles with the cream: either slice them open, pipe in the filling, and replace the tops, or make a small hole and pipe the cream inside.", 

                ],
                note: ""
             }
        },
        "dessert_napoleon_cake":  {
            ru: {
                title: "Торт Наполеон",
                meta:  {
                    time: "180 мин",
                    servings: "12 порций"
                  },
                ingredients: [
                "850 г замороженного теста", 
                "500 мл молока", 
                "2 яйца", 
                "40 г муки", 
                "150 г сахара", 
                "100 г сливочного масла", 
                "10 г ванильного сахара", 

                ],
                instructions: [
                "Начните с приготовления крема. В небольшой кастрюльке венчиком взбейте муку, сахар, ванильный сахар и яйца до однородности.", 
                "Постепенно влейте небольшое количество молока, тщательно взбивая, чтобы не было комочков.", 
                "Продолжайте вливать оставшееся молоко, взбивая смесь до полной однородности.", 
                "Поставьте кастрюльку на слабый огонь. Варите, постоянно помешивая, особенно по дну, чтобы не образовались комочки.", 
                "Как только крем загустеет и начнет закипать, снимите его с огня.", 
                "Добавьте размягченное сливочное масло в горячий крем и мешайте, пока оно полностью не растает и не вмешается.", 
                "Переложите крем в широкую миску для более быстрого остывания. Накройте пищевой пленкой «в контакт», чтобы не образовалась корочка. Дайте остыть в течение 2-3 часов.", 
                "Перейдите к приготовлению теста. Выложите тесто и дайте ему полностью разморозиться.", 
                "Подготовьте блюдо для подачи и застелите его фольгой.", 
                "Когда тесто разморозится, слегка припылите мукой рабочую поверхность и само тесто. Немного раскатайте его, затем вырежьте по форме вашего блюда. В идеале у вас должно получиться 4 коржа, но можно сделать больше слоев, раскатав тесто тоньше.", 
                "Выпекайте коржи и обрезки на противне, застеленном пергаментом, на среднем уровне духовки в режиме верхнего и нижнего нагрева при 220°C в течение 7-12 минут до золотистого цвета.", 
                "Дайте коржам остыть, затем измельчите обрезки в мелкую крошку.", 
                "Когда коржи и крем полностью остынут, распределите крем по каждому коржу. Посыпьте верх торта крошкой и уберите в холодильник. Через 2-3 часа торт уже можно есть, но он будет менее пропитанным. На следующий день торт станет максимально мягким.", 

                ],
                note: "Если вас раздражает, что слоеное тесто при нарезке разлетается по всей кухне, попробуйте рецепт <a href='dessert_napoleon_individual.html' class='elegant-link keep-link'>Наполеона в стакане</a>."
             },
            en: {
                title: "Napoleon Cake",
                meta:  {
                    time: "180 minutes",
                    servings: "Serves 12"
                  },
                ingredients: [
                "850 g frozen puff pastry", 
                "500 ml milk", 
                "2 eggs", 
                "40 g flour", 
                "150 g sugar", 
                "100 g butter", 
                "10 g vanilla sugar", 

                ],
                instructions: [
                "Begin with the cream. In a small saucepan, whisk together the flour, sugar, vanilla sugar, and eggs until smooth.", 
                "Gradually pour in a small amount of the milk, whisking thoroughly to prevent lumps.", 
                "Add the remaining milk, whisking until completely smooth.", 
                "Place the saucepan over low heat and cook, stirring constantly, especially along the bottom, until thickened.", 
                "As soon as the cream thickens and begins to boil, remove it from the heat.", 
                "Add the softened butter to the hot cream and stir until fully melted and incorporated.", 
                "Transfer the cream to a wide bowl to cool more quickly. Cover with cling film in direct contact and allow to cool for 2–3 hours.", 
                "Prepare the pastry. Remove the dough and allow it to thaw completely.", 
                "Prepare a serving dish and line it with foil.", 
                "Once thawed, lightly flour the work surface and the pastry. Roll it out slightly and cut to fit the shape of your dish. Ideally, you should obtain four layers, though more layers can be made by rolling the pastry thinner.", 
                "Bake the layers and trimmings on a parchment-lined tray at 220°C using top-and-bottom heat for 7–12 minutes, until golden.", 
                "Allow the layers to cool, then crush the trimmings into fine crumbs.", 
                "Once both layers and cream are fully cooled, spread the cream evenly between the layers. Sprinkle the top with crumbs and refrigerate. The cake may be enjoyed after several hours, though it will be less infused. By the next day, it will reach its ideal softness.", 

                ],
                note: "If you find it frustrating that puff pastry scatters crumbs all over the kitchen when sliced, try the <a href='dessert_napoleon_individual.html' class='elegant-link keep-link'>Napoleon in a cup</a> variation."
             }
        },
        "sauce_vinaigrette_dressing":  {
            ru: {
                title: "Винегретная заправка",
                meta:  {
                    time: "5 мин",
                    servings: "50 - 55 г"
                  },
                ingredients: [
                "4 ч.л. оливкового масла", 
"3 ч.л. бальзамического соуса", 
"1 ч.л. меда", 
"1 ч.л. зернистой горчицы", 
"1 ч.л. лимоного сока", 
"1 зубчик чеснока", 
"Соль, перец - по вкусу", 

                ],
                instructions: [
                "Нарежьте красный лук полукольцами, переложите в тарелочку, залейте уксусом и водой в равных пропорциях и уберите в холодильник.", 
"Нарежьте кубиками свеклу и фету. Рукколу промойте и обсушите.", 
"Для соуса смешайте оливковое масло, бальзамический соус, мед, зернистую горчицу, сок лимона и выдавите чеснок. Перемешайте до образования однородной эмульсии. Добавьте соль и перец по вкусу.", 
"Соедините лук, свеклу, фету и рукколу в салатнике, аккуратно перемешайте.", 
"Вмешайте соус и подавайте.", 

                ],
                note: "Подходит для салата на 2-4 человека."
             },
            en: {
                title: "Vinaigrette Dressing",
                meta:  {
                    time: "5 minutes",
                    servings: "50 - 55 gr"
                  },
                ingredients: [
                "4 tsp olive oil", 
"3 tsp balsamic glaze", 
"1 tsp honey", 
"1 tsp wholegrain mustard", 
"1 tsp lemon juice", 
"1 garlic clove", 
"Salt and black pepper, to taste", 

                ],
                instructions: [
                "Thinly slice the red onion into half-moons. Place in a small bowl, cover with equal parts vinegar and water, and refrigerate.", 
"Dice the beetroot and feta. Rinse and pat the arugula dry.", 
"To make the dressing, combine the olive oil, balsamic glaze, honey, wholegrain mustard, lemon juice, and crushed garlic. Whisk until smooth and emulsified. Season with salt and black pepper to taste.", 
"Combine the onion, beetroot, feta, and arugula in a salad bowl. Toss gently.", 
"Add the dressing, toss lightly, and serve.", 

                ],
                note: "This dressing is enough for a salad serving 2–4 people."
             }
        },
        "sauce_yogurt_dressing":  {
            ru: {
                title: "Йогуртовая заправка",
                meta:  {
                    time: "5 мин",
                    servings: "110 - 115 г"
                  },
                ingredients: [
                "100 г греческого йогурта", 
"1 зубчик чеснока", 
"1 пучок укропа", 
"Соль, сахар - по вкусу", 

                ],
                instructions: [
                "Измельчите укроп, натрите чеснок, добавьте йогурт, соль и сахар по вкусу, перемешайте.", 

                ],
                note: "Подходит не только для крупнолистового салата, но и в качестве дипа для марковки, болгарского перца или огурца."
             },
            en: {
                title: "Jogurt Dressing",
                meta:  {
                    time: "5 minutes",
                    servings: "110 - 115 gr"
                  },
                ingredients: [
                "100 g Greek yogurt", 
"1 garlic clove", 
"1 bunch of fresh dill", 
"Salt and sugar, to taste", 

                ],
                instructions: [
                "Finely chop the dill and grate the garlic. Add the Greek yogurt, season with salt and sugar to taste, and mix well.", 

                ],
                note: "This sauce is great not only with leafy salads but also as a dip for carrot sticks, bell peppers, or cucumber."
             }
        },
        "sauce_custard":  {
            ru: {
                title: "Заварной крем",
                meta:  {
                    time: "80 мин",
                    servings: "850 - 900 г"
                  },
                ingredients: [
                "500 мл молока", 
                "150 г сахара", 
                "2 яйца", 
                "40 г муки", 
                "10 г ванильного сахара", 
                "100 г сливочного масла", 

                ],
                instructions: [
                "Достаньте из холодильника сливочное масло, чтобы оно размягчилось.", 
                "В небольшой кастрюле венчиком взбейте муку, сахар, ванильный сахар и яйца до получения однородной массы.", 
                "Постепенно влейте небольшое количество молока, тщательно взбивая, чтобы не было комочков.", 
                "Продолжая взбивать, добавьте оставшееся молоко и перемешайте до полной однородности.", 
                "Поставьте кастрюлю на медленный огонь. Варите, постоянно помешивая (особенно тщательно по дну), чтобы не образовались комочки.", 
                "Когда заварной крем загустеет и вот-вот начнет закипать, снимите его с огня.", 
                "Добавьте в горячий крем размягченное сливочное масло и перемешивайте, пока оно полностью не растает и не вмешается.", 
                "Перелейте крем в широкую миску для более быстрого остывания. Накройте пищевой пленкой так, чтобы она касалась поверхности крема (это предотвратит образование корочки). Оставьте остывать на 2-3 часа.", 

                ],
                note: "Отличный крем для <a href='dessert_napoleon_cake.html' class='elegant-link keep-link'>наполеона</a> или <a href='dessert_profiterol.html' class='elegant-link keep-link'>профитролей</a>."
             },
            en: {
                title: "Сustard Sauce",
                meta:  {
                    time: "80 minutes",
                    servings: "850 - 900 g"
                  },
                ingredients: [
                "500 ml milk", 
                "150 g sugar", 
                "2 eggs", 
                "40 g flour", 
                "10 g vanilla sugar", 
                "100 g butter", 

                ],
                instructions: [
                "Take the butter out of the refrigerator so it can soften.", 
                "In a small saucepan, whisk together the flour, sugar, vanilla sugar, and eggs until smooth.", 
                "Gradually pour in a small amount of milk, whisking thoroughly to prevent lumps.", 
                "While continuing to whisk, add the remaining milk and mix until completely smooth.", 
                "Place the saucepan over low heat. Cook while stirring constantly (especially along the bottom) to prevent lumps from forming.", 
                "When the custard thickens and is just about to boil, remove it from the heat.", 
                "Add the softened butter to the hot custard and stir until it has completely melted and incorporated.", 
                "Transfer the cream to a wide bowl so it cools faster. Cover with plastic wrap touching the surface of the cream (this prevents a skin from forming) and let it cool for 2–3 hours.", 

                ],
                note: "An excellent cream for <a href='dessert_napoleon_cake.html' class='elegant-link keep-link'>Napoleon cake</a> or <a href='dessert_profiterol.html' class='elegant-link keep-link'>profiteroles</a>."
             }
        },
        "sauce_raspberry_curd":  {
            ru: {
                title: "Малиновый курд",
                meta:  {
                    time: "30 мин",
                    servings: "200 - 220 г"
                  },
                ingredients: [
                "150 г малины (свежей или замороженной)", 
                "2 яйца", 
                "50 г сахара", 
                "30 сливочного масла", 
                "2 ст.л. лимонного сока", 

                ],
                instructions: [
                "Пробейте блендером малину и протрите через сито, чтобы удалить косточки.", 
                "Взбейте яйца с половиной сахара.", 
                "В кастрюлю выложите малиновое пюре, лимонный сок и вторую половину сахара. Нагрейте почти до кипения.", 
                "Осторожно, постоянно помешивая яйца, влейте 1/3 горячего малинового пюре в яичную смесь. Эта процедура нужна, чтобы яйца не свернулись.", 
                "Тонкой струйкой, постоянно помешивая, влейте темперированную яичную смесь обратно в оставшееся пюре и, не переставая мешать, варите на очень медленном огне до появления характерных пыхов (как у заварного крема), то есть до загустения.", 
                "Слегка остудите крем, добавьте кусочки мягкого сливочного масла и очень хорошо взбейте венчиком.", 
                "Накройте пищевой пленкой так, чтобы она касалась поверхности крема, оставьте до полного остывания.", 

                ],
                note: "Отличная начинка для для <a href='dessert_cupcake_creamchease_straberry_jam.html' class='elegant-link keep-link'>капкейков</a> или как добавка к <a href='breakfast_oat_porridge.html' class='elegant-link keep-link'>овсяной каше</a>."
             },
            en: {
                title: "Raspberry Curd",
                meta:  {
                    time: "30 minutes",
                    servings: "200 - 220 g"
                  },
                ingredients: [
                "150 g raspberries (fresh or frozen)", 
                "2 eggs", 
                "50 g sugar", 
                "30 g butter", 
                "2 tbsp lemon juice", 

                ],
                instructions: [
                "Blend the raspberries and strain the puree through a sieve to remove the seeds.", 
                "Whisk the eggs with half of the sugar.", 
                "In a saucepan, combine the raspberry puree, lemon juice, and the remaining sugar. Heat until just below boiling.", 
                "Carefully temper the eggs: while constantly whisking the egg mixture, slowly pour in about one-third of the hot raspberry puree. This prevents the eggs from curdling.", 
                "In a thin stream, pour the tempered egg mixture back into the remaining puree, stirring constantly. Cook over very low heat until it thickens and begins to release gentle bubbles, similar to custard.", 
                "Let the cream cool slightly, then add the softened butter in pieces and whisk thoroughly until smooth.", 
                "Cover with plastic wrap touching the surface of the cream and leave to cool completely.", 

                ],
                note: "A wonderful filling for <a href='dessert_cupcake_creamchease_straberry_jam.html' class='elegant-link keep-link'>cupcakes</a> or as an addition to <a href='breakfast_oat_porridge.html' class='elegant-link keep-link'>oatmeal</a>."
             }
        },
        "sauce_bolognese":  {
            ru: {
                title: "Соус Болонезе",
                meta:  {
                    time: "110 мин",
                    servings: "1,1 - 1,3 кг"
                  },
                ingredients: [
                "800 г фарша", 
                "500 г пассата или томаты в собственном соку", 
                "200 мл красного сухого вина", 
                "1 средняя луковица", 
                "1 средняя морковь", 
                "1 ч.л. сушеного базилика", 
                "1 лавровый лист", 
                "Соль, перец, сахар", 

                ],
                instructions: [
                "Мелко нарежьте лук. Морковь натрите на мелкой терке или тоже очень мелко нарежьте ножом. Чем мельче кусочки, тем больше они растворятся в соусе, сделав его гуще и однороднее.", 
                "В глубокой сковороде, сотейнике или кастрюле с толстым дном разогрейте немного растительного масла (или оливкового). Выложите лук и морковь. Жарьте на среднем огне 5–7 минут, пока лук не станет прозрачным и мягким.", 
                "Добавьте фарш к овощам. Разбивайте его лопаткой, чтобы не было больших комков. Жарьте, помешивая, пока фарш не перестанет быть красным и не начнет слегка румяниться.", 
                "Увеличьте огонь до максимума и влейте красное вино. Перемешайте. Дайте алкоголю выпариться в течение 2-3 минут.", 
                "Добавьте пассату или томаты в собственном соку, щепотку сахара, сушеный базилик и лавровый лист. Доведите соус до кипения, убавьте огонь до самого минимума (чтобы едва булькало) и оставьте тушиться на 1-1,5 ч.", 
                "Периодически помешивайте, чтобы соус не пригорел. Если жидкость выкипит слишком сильно, а соус еще не готов, можно подлить немного кипятка.", 
                "За 10 минут до готовности посолите и поперчите по вкусу и выньте лавровый лист.", 

                ],
                note: "Отличная основа для <a href='main_dish_lasagna.html' class='elegant-link keep-link'>лазаньи</a>, пастицио или пасты."
             },
            en: {
                title: "Sauce Bolognese",
                meta:  {
                    time: "110 minutes",
                    servings: "1.1 - 1.3 kg"
                  },
                ingredients: [
                "800 g ground meat", 
                "500 g passata or canned tomatoes in their own juice", 
                "200 ml dry red wine", 
                "1 medium onion", 
                "1 medium carrot", 
                "1 tsp dried basil", 
                "1 bay leaf", 
                "Salt, black pepper, sugar", 

                ],
                instructions: [
                "Finely chop the onion. Grate the carrot on a fine grater or chop it very finely with a knife. The smaller the pieces, the more they will dissolve into the sauce, making it thicker and smoother.", 
                "In a deep frying pan, sauté pan, or heavy-bottomed pot, heat a little vegetable or olive oil. Add the onion and carrot and cook over medium heat for 5–7 minutes until the onion becomes soft and translucent.", 
                "Add the ground meat to the vegetables. Break it up with a spatula so there are no large lumps. Cook, stirring, until the meat is no longer red and begins to brown slightly.", 
                "Increase the heat to high and pour in the red wine. Stir and allow the alcohol to evaporate for 2–3 minutes.", 
                "Add the passata or tomatoes in their own juice, pinch of sugar, the dried basil, and the bay leaf. Bring the sauce to a boil, then reduce the heat to the lowest setting (so it barely simmers) and let it cook for 1–1.5 hours.", 
                "Stir occasionally to prevent the sauce from sticking. If too much liquid evaporates before the sauce is ready, add a little boiling water.", 
                "About 10 minutes before the sauce is done, season with salt and black pepper to taste and remove the bay leaf.", 

                ],
                note: "An excellent base for <a href='main_dish_lasagna.html' class='elegant-link keep-link'>lasagna</a>, pastitsio, or pasta."
             }
        },

    }
};