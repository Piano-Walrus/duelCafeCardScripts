const searchCondition = "IS_MONSTER && NAME == %Trirealm Rift%";

"commands":[
    {
        "trigger_range":[10,14],
        "msg":"Resolve $name's on-summon effect?",
        "options":[
            "label=Banish the top card of your Deck face-down¬upto¬source=0¬dest=5¬rand=1"
        ]
    },
    {
        "conditions":{
            "control_self":"$searchCondition",
            "zone":5
        },
        "msg":"Resolve $name's ignition effect?",
        "options":[
              "label=Add up to 2 of your face-down banished \"Trirealm Rift\" monsters with different names to your hand¬search(3,255,[3],\"$searchCondition && LOCATION == 5\")"
        ]
    }
]
