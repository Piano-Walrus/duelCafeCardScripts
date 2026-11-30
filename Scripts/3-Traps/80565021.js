const arch = "Angelechy";

"commands":[
    {
        "trigger_range":[20,24],
        "options":[
            {
                "label":"Place 1 \"$arch\" Field Spell from your hand, Deck, or GY, face-up on the field, and Special Summon 1 Level 2 or 7 \"$arch\" monster from your ED to the EMZ, and place 1 \"$arch\" from your ED in the Spell/Trap Zone",
                "script":{
                    error("running search command...");
                    search(0,255,[0,2],\"FRAME == %field% && NAME == %$arch%\");
                    then;
                    break_if(\"$num_searched != 1\");
                    error("\"$name_searched\" searched. running second search command...");
                    search(1,255,[1],\"NAME == %$arch% && (LVL == 2 || LVL == 7)\");
                    then;
                    break_if(\"$num_searched != 1\");
                    error("\"$name_searched\" searched. running second search command...");
                    search(1,255,[1],\"NAME == %$arch%\");
                }
            }
        ]
    }
]
