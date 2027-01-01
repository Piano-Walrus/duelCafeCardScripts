const archetype = "Junk";
const searchCondition = "NAME == %$archetype% && NAME != $name && LOCATION == 4";

"commands":[
    {
        "conditions":{
            "control_self":"$searchCondition",
            "zone":4
        },
        "trigger_range":[10,14],
        "msg":"TEST EFFECT",
        "options":[
            "label=Test¬debug¬search(3,255,[3],\"$searchCondition\")"
        ]
    }
]
