const searchCondition = "IS_MONSTER && TYPES == fiend && (TYPES == fusion || FRAME == %fusion%)";

"commands":[
    {
        "conditions":{
            "AND":[
                {
                    "control_self":"$searchCondition",
                    "zone":1
                },
                {
                    "control_self":0,
                    "zone":2
                }
            ]
        },
        "options":[
            "label":"Fusion Summon 1 Fiend Fusion Monster from your Extra Deck, by shuffling its materials from your GY into the Deck",
            "script":{
                debug;
                search(1,255,[1],\"$searchCondition\");
                then;
                break_if("$num_searched != 1");
                split("$desc_searched", "\n");
                log("$split_result[0] $split_result[1]");
                split("$split_result[0]", " + ");
                log("$split_result[0] $split_result[1]");   
                search(2,-1,[2]);
            }
        ]
    }
]
