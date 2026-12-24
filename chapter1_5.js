let chapter15Mode=false;

let ch15PlayerLives=20;

let ch15Boss=null;
let ch15BossStage=0;
let ch15BossPool13=[];
let ch15BossPool45=[];

let ch15PlayerBullets=[];
let ch15EnemyBullets=[];
let ch15Trash=[];
let ch15EnemyTrash=[];
let ch15TrashKills=0;
let ch15TrashLifeReward=0;

let ch15SkillCooldown=0;

let ch15SkillCooldown2=0;
let ch15SkillCooldown3=0;

let ch15SkillFlash=0;

let ch15StageTimer=0;
let ch15BossTimer=0;

const CH15_SPLIT = 200;

let ch15Transition=false;
let ch15NextStageValue=null;
const chapter15BossHp = (stage) => {
    if (stage === 1.5) return 10;
    if (stage === 2.5) return 20;
    if (stage === 3.5) return 30;
    if (stage === 4.5) return 40;
    if (stage === 5.5) return 50;
    return 10;
};
const chapter15BossData={

    "1.5":{
        name:"Naruya",
        img:imgNaruya,
        type:"night",
        hp:chapter15BossHp,
        maxHp:chapter15BossHp
    },

    "2.5":{
        name:"Velsira",
        img:imgVelsira,
        type:"blood",
        hp:chapter15BossHp,
        maxHp:chapter15BossHp
    },

    "3.5":{
        name:"Milipsar",
        img:imgMilipsar,
        type:"star",
        hp:chapter15BossHp,
        maxHp:chapter15BossHp
    },

    "4.5":{
        name:"Yoruto",
        img:imgYoruto,
        type:"gentle",
        hp:chapter15BossHp,
        maxHp:chapter15BossHp
    },

    "5.5":{
        name:"Mireika",
        img:imgMireika,
        type:"chase",
        hp:chapter15BossHp,
        maxHp:chapter15BossHp
    },

    "6.5":{
        name:"Tsuyume",
        img:imgTsuyume,
        type:"dream",
        hp:60,
        maxHp:60
    },

    "9.0":{
        name:"Kurozen",
        img:imgKurozen,
        type:"dark",
        hp:75,
        maxHp:75
    }

};
function chapter15Reset(){

    chapter15Mode=(chapter===1.5);

    if(!chapter15Mode)
        return;

    ch15PlayerLives=20;
if(uhmActive){
    ch15PlayerLives=1;
}

    ch15BossStage=0;
    ch15BossPool13=["1.5","2.5","3.5"];
    ch15BossPool45=["4.5","5.5"];

    ch15PlayerBullets.length=0;
    ch15EnemyBullets.length=0;
    ch15Trash.length=0;
    ch15EnemyTrash.length=0;

ch15TrashKills=0;
ch15TrashLifeReward=0;

ch15SkillCooldown=0;
ch15SkillCooldown2=0;
ch15SkillCooldown3=0;

ch15SkillFlash=0;

    ch15StageTimer=0;
    ch15BossTimer=0;

    ch15Transition=false;
    ch15NextStageValue=null;

    player.x=90;
    player.y=300;

    let data=chapter15CurrentBoss();

    if(!data)
        return;

    ch15Boss={
        id:data.id,
        name:data.name,
        img:data.img,
        type:data.type,

        x:320,
        y:300,

        hp:data.hp,
        maxHp:data.hp,

aiLevel:
    Math.min(
        7,
        Math.max(
            1,
            Math.floor(
                parseFloat(stage)
            )
        )
    ),

        fireTimer:0,
        dodgeTimer:0,
        dodgeDir:1,

        skillTimer:
            100+
            Math.random()*100,

        moveTimer:0,
        moveTargetX:320,
        moveTargetY:300
    };

    startBossDialogue(parseFloat(ch15Boss.id),"encounter");
}
function chapter15CurrentBoss(){
    let id = stage.toFixed(1);

    if(stage===1.5 || stage===2.5 || stage===3.5){
        if(ch15BossPool13.length>0){
            let idx=Math.floor(Math.random()*ch15BossPool13.length);
            id=ch15BossPool13.splice(idx,1)[0];
        }
    }else if(stage===4.5 || stage===5.5){
        if(ch15BossPool45.length>0){
            let idx=Math.floor(Math.random()*ch15BossPool45.length);
            id=ch15BossPool45.splice(idx,1)[0];
        }
    }

    let base = chapter15BossData[id];
    if(!base) return null;

    let finalHp = typeof base.hp === "function" ? base.hp(stage) : base.hp;

    return {
        id: id,
        name: base.name,
        img: base.img,
        type: base.type,
        hp: finalHp,
        maxHp: finalHp
    };
}
function chapter15SpawnPlayerTrash(){

    let difficulty=
        Math.floor(parseFloat(stage));

    if(
        ch15Trash.length>=
        2+difficulty
    )
        return;

    ch15Trash.push({

        x:225+Math.random()*150,

        y:-20,

        vx:
            (Math.random()<0.5?-1:1)*
            (0.25+difficulty*0.05),

        vy:
            1.2+
            Math.random()*0.8+
            difficulty*0.08,

        hp:3+difficulty,

        fireTimer:
            30+
            Math.random()*60
    });

}

function chapter15SpawnEnemyTrash(){

    let difficulty=
        Math.floor(parseFloat(stage));

    if(
        ch15EnemyTrash.length>=
        2+difficulty
    )
        return;

    ch15EnemyTrash.push({

x:40+Math.random()*120,

        y:-20,

        vx:
            (Math.random()<0.5?-1:1)*
            (0.25+difficulty*0.05),

        vy:
            1.2+
            Math.random()*0.8+
            difficulty*0.08,

        hp:3+difficulty,

        fireTimer:
            30+
            Math.random()*60
    });

}

function chapter15EnemyDodge(){

    if(!ch15Boss)
        return;

    let difficulty=ch15Boss.aiLevel;

    if(ch15Boss.dodgeTimer>0)
        ch15Boss.dodgeTimer--;

    const speed=1.5+difficulty*0.3;
    const bossHitbox=14;

    const visibleBullets=ch15PlayerBullets.filter(b =>
        (b.skill || b.trashShot) &&
        b.x>=CH15_SPLIT &&
        b.x<=canvas.width &&
        b.y>=0 &&
        b.y<=canvas.height
    );

    const visibleTrash=ch15EnemyTrash.filter(e =>
        e.x>=CH15_SPLIT &&
        e.x<=canvas.width &&
        e.y>=0 &&
        e.y<=canvas.height
    );

    if(visibleBullets.length===0 && visibleTrash.length===0)
        return;

    const directions=[
        [0,0],
        [1,0],
        [-1,0],
        [0,1],
        [0,-1],
        [0.707,0.707],
        [-0.707,0.707],
        [0.707,-0.707],
        [-0.707,-0.707]
    ];

    let bestX=ch15Boss.x;
    let bestY=ch15Boss.y;
    let bestScore=-Infinity;

    for(const [dx,dy] of directions){

        let testX=ch15Boss.x+dx*speed;
        let testY=ch15Boss.y+dy*speed;

        testX=Math.max(CH15_SPLIT+20,Math.min(380,testX));
        testY=Math.max(20,Math.min(580,testY));

        let safe=true;
        let minDistance=Infinity;

        for(const b of visibleBullets){

            let futureX=b.x+b.vx;
            let futureY=b.y+b.vy;

            let dist=Math.hypot(futureX-testX,futureY-testY);

            const requiredDistance=bossHitbox+(b.r||4);
            const clearance=dist-requiredDistance;

            minDistance=Math.min(minDistance,clearance);

            if(clearance<=0){
                safe=false;
                break;
            }
        }

        if(!safe) continue;

        for(const e of visibleTrash){

            let futureX=e.x+e.vx;
            let futureY=e.y+e.vy;

            let dist=Math.hypot(futureX-testX,futureY-testY);

            const requiredDistance=bossHitbox+8;
            const clearance=dist-requiredDistance;

            minDistance=Math.min(minDistance,clearance);

            if(clearance<=0){
                safe=false;
                break;
            }
        }

        if(!safe) continue;

        let score=minDistance;

        if(
            testX<CH15_SPLIT+30 ||
            testX>370 ||
            testY<30 ||
            testY>570
        ){
            score-=20;
        }

        if(score>bestScore){
            bestScore=score;
            bestX=testX;
            bestY=testY;
        }
    }

    if(bestX!==ch15Boss.x || bestY!==ch15Boss.y){
        ch15Boss.dodgeTimer=20;
    }

    if(stage===9){
        ch15Boss.x=bestX;
        ch15Boss.y=bestY;
    }else{
        let smoothFactor=Math.max(0.15,0.92-difficulty*0.12);
        let lerp=1-smoothFactor;
        ch15Boss.x+=(bestX-ch15Boss.x)*lerp;
        ch15Boss.y+=(bestY-ch15Boss.y)*lerp;
    }
}
function chapter15EnemyMove(){

    if(!ch15Boss)
        return;

    let difficulty=ch15Boss.aiLevel;
    let speed=0.7+difficulty*0.12;

    if(ch15Trash.length>0){

        let target=null;
        let maxY=-Infinity;

        for(const e of ch15Trash){
            if(e.y>maxY && e.y<ch15Boss.y){
                maxY=e.y;
                target=e;
            }
        }

        if(target){
            let dx=target.x-ch15Boss.x;
            if(Math.abs(dx)>4){
                ch15Boss.x+=Math.sign(dx)*speed;
            }

            let preferredY=Math.max(320,target.y+120);
            preferredY=Math.min(550,preferredY);
            let dy=preferredY-ch15Boss.y;
            if(Math.abs(dy)>4){
                ch15Boss.y+=Math.sign(dy)*speed;
            }
            return;
        }

    }

    ch15Boss.moveTimer--;

    if(ch15Boss.moveTimer<=0){

        ch15Boss.moveTimer=
            50+
            Math.random()*90;

        ch15Boss.moveTargetX=
            CH15_SPLIT+35+
            Math.random()*145;

        ch15Boss.moveTargetY=
            45+
            Math.random()*510;

    }

    let dx=
        ch15Boss.moveTargetX-
        ch15Boss.x;

    let dy=
        ch15Boss.moveTargetY-
        ch15Boss.y;

    let dist=Math.hypot(dx,dy);

    if(dist>2){

        let angle=Math.atan2(dy,dx);
        let snapAngle=Math.round(angle/(Math.PI/4))*(Math.PI/4);

        ch15Boss.x+=Math.cos(snapAngle)*speed;
        ch15Boss.y+=Math.sin(snapAngle)*speed;

    }

}

function chapter15EnemyDodge(){

    if(!ch15Boss)
        return;

    let difficulty=ch15Boss.aiLevel;

    if(ch15Boss.dodgeTimer>0)
        ch15Boss.dodgeTimer--;

    const speed=1.5+difficulty*0.3;
    const bossHitbox=14;

    const visibleBullets=ch15PlayerBullets.filter(b =>
        (b.skill || b.trashShot) &&
        b.x>=CH15_SPLIT &&
        b.x<=canvas.width &&
        b.y>=0 &&
        b.y<=canvas.height
    );

    const visibleTrash=ch15EnemyTrash.filter(e =>
        e.x>=CH15_SPLIT &&
        e.x<=canvas.width &&
        e.y>=0 &&
        e.y<=canvas.height
    );

    if(visibleBullets.length===0 && visibleTrash.length===0)
        return;

    const directions=[
        [0,0],
        [1,0],
        [-1,0],
        [0,1],
        [0,-1],
        [0.707,0.707],
        [-0.707,0.707],
        [0.707,-0.707],
        [-0.707,-0.707]
    ];

    let bestX=ch15Boss.x;
    let bestY=ch15Boss.y;
    let bestScore=-Infinity;

    for(const [dx,dy] of directions){

        let testX=ch15Boss.x+dx*speed;
        let testY=ch15Boss.y+dy*speed;

        testX=Math.max(CH15_SPLIT+20,Math.min(380,testX));
        testY=Math.max(20,Math.min(580,testY));

        let safe=true;
        let minDistance=Infinity;

        for(const b of visibleBullets){

            let futureX=b.x+b.vx;
            let futureY=b.y+b.vy;

            let dist=Math.hypot(futureX-testX,futureY-testY);

            const requiredDistance=bossHitbox+(b.r||4);
            const clearance=dist-requiredDistance;

            minDistance=Math.min(minDistance,clearance);

            if(clearance<=0){
                safe=false;
                break;
            }
        }

        if(!safe) continue;

        for(const e of visibleTrash){

            let futureX=e.x+e.vx;
            let futureY=e.y+e.vy;

            let dist=Math.hypot(futureX-testX,futureY-testY);

            const requiredDistance=bossHitbox+8;
            const clearance=dist-requiredDistance;

            minDistance=Math.min(minDistance,clearance);

            if(clearance<=0){
                safe=false;
                break;
            }
        }

        if(!safe) continue;

        let score=minDistance;

        if(
            testX<CH15_SPLIT+30 ||
            testX>370 ||
            testY<30 ||
            testY>570
        ){
            score-=20;
        }

        if(score>bestScore){
            bestScore=score;
            bestX=testX;
            bestY=testY;
        }
    }

    if(bestX!==ch15Boss.x || bestY!==ch15Boss.y){
        ch15Boss.dodgeTimer=20;
    }

    if(stage===9){
        ch15Boss.x=bestX;
        ch15Boss.y=bestY;
    }else{
        let smoothFactor=Math.max(0.15,0.92-difficulty*0.12);
        let lerp=1-smoothFactor;
        ch15Boss.x+=(bestX-ch15Boss.x)*lerp;
        ch15Boss.y+=(bestY-ch15Boss.y)*lerp;
    }
}

function chapter15EnemyShoot(){

    if(!ch15Boss)
        return;

    ch15Boss.fireTimer--;

    if(ch15Boss.fireTimer>0)
        return;

    let difficulty=ch15Boss.aiLevel;

    ch15Boss.fireTimer=
        Math.max(
            18,
            70-difficulty*7
        );

    let count=
        1+
        Math.floor(difficulty/2);

    for(let i=0;i<count;i++){

        let offset=
            (i-(count-1)/2)*
            12;

        chapter15BossBullet(
            ch15Boss.x+offset,
            ch15Boss.y
        );

    }

}

function chapter15BossBullet(x,y){

    let type=ch15Boss.type;

    let speed=
        2.2+
        ch15Boss.aiLevel*0.15;

    let b={

        x:x,
        y:y,

        vx:0,
        vy:-speed,

        r:5,

        type:type,

        life:900,

        normal:true

    };

    if(type==="night")
        b.r=7;

    if(type==="blood")
        b.r=6;

    if(type==="star")
        b.star=true;

    if(type==="gentle")
        b.r=4;

    if(type==="chase"){

        b.homing=false;
        b.homingTime=0;

    }

    if(type==="dream"){

        b.wave=false;
        b.waveTime=0;

    }

    if(type==="dark"){

        b.dark=true;
        b.r=8;

    }

    ch15EnemyBullets.push(b);

}

function chapter15BossPattern(){

    if(!ch15Boss)
        return;

    ch15Boss.skillTimer--;

    if(ch15Boss.skillTimer>0)
        return;

    let type=ch15Boss.type;

    let difficulty=ch15Boss.aiLevel;

    ch15Boss.skillTimer=
        Math.max(
            90,
            170-difficulty*8
        )+
        Math.random()*100;

    if(type==="night"){

        let count=
            18+difficulty*2;

        let rotation=
            frame*0.035;

        for(let i=0;i<count;i++){

            let a=
                rotation+
                i*Math.PI*2/count;

            let speed=
                0.9+
                difficulty*0.08+
                (i%2)*0.35;

            ch15EnemyBullets.push({

                x:90,
                y:150,

                vx:Math.cos(a)*speed,
                vy:Math.sin(a)*speed,

                r:7,

                type:"night",
                darkGlow:true

            });

        }

        for(let i=0;i<8;i++){

            let a=
                -rotation+
                i*Math.PI*2/8;

            ch15EnemyBullets.push({

                x:90,
                y:150,

                vx:Math.cos(a)*2.2,
                vy:Math.sin(a)*2.2,

                r:4,

                type:"night",
                darkGlow:true

            });

        }

    }

    else if(type==="blood"){

        for(let i=0;i<20;i++){

            let x=
                20+
                Math.random()*160;

            ch15EnemyBullets.push({

                x:x,
                y:-10,

                vx:
                    (Math.random()-0.5)*0.5,

                vy:
                    1.5+
                    Math.random()*1.2,

                r:6,

                type:"blood"

            });

        }

    }

    else if(type==="star"){

        let base=
            Math.atan2(
            player.y-150,
            player.x-90
            );

        for(let i=-4;i<=4;i++){

            let a=
                base+
                i*0.10;

            ch15EnemyBullets.push({

                x:90,
                y:150,

                vx:Math.cos(a)*3.2,
                vy:Math.sin(a)*3.2,

                r:7,

                star:true,

                type:"star"

            });

        }

        for(let i=0;i<8;i++){

            let a=
                i*Math.PI/4+
                frame*0.02;

            ch15EnemyBullets.push({

                x:90,
                y:150,

                vx:Math.cos(a)*1.5,
                vy:Math.sin(a)*1.5,

                r:5,

                star:true,

                type:"star"

            });

        }

    }

    else if(type==="gentle"){

        let rotation=
            frame*0.018;

        for(let i=0;i<50;i++){

            let a=
                rotation+
                i*Math.PI*2/50;

            let speed=
                1.0+
                (i%3)*0.25;

            ch15EnemyBullets.push({

                x:90,
                y:150,

                vx:Math.cos(a)*speed,
                vy:Math.sin(a)*speed,

                r:4,

                type:"gentle",

                gentle:true

            });

        }

        for(let i=0;i<10;i++){

            let a=
                rotation*2+
                i*0.25;

            ch15EnemyBullets.push({

                x:90,
                y:150,

                vx:Math.cos(a)*0.8,
                vy:Math.sin(a)*0.8,

                r:3,

                type:"gentle",

                gentle:true

            });

        }

    }

    else if(type==="chase"){

        let a=
            Math.atan2(
                player.y-150,
                player.x-90
            );

            ch15EnemyBullets.push({

                x:90,
                y:150,

                vx:Math.cos(a)*2.0,
                vy:Math.sin(a)*2.0,

                r:8,

                type:"chase",

                homing:true,

                homingTime:100

            });

        for(let side of [-1,1]){

            let b=
                a+
                side*0.42;

            ch15EnemyBullets.push({

                x:90,
                y:150,

                vx:Math.cos(b)*3.4,
                vy:Math.sin(b)*3.4,

                r:4,

                type:"chase",

                homing:true,

                homingTime:90

            });

        }

    }

    else if(type==="dream"){

        let rotation=
            frame*0.025;

        for(let i=0;i<20;i++){

            let a=
                rotation+
                i*Math.PI*2/20;

            ch15EnemyBullets.push({

                x:90,
                y:150,

                vx:Math.cos(a)*1.8,
                vy:Math.sin(a)*1.8,

                r:30,

                type:"dream",

                wave:true,

                waveTime:
                    i*Math.PI*2/10

            });

        }

        for(let i=0;i<12;i++){

            let a=
                -rotation+
                i*Math.PI*2/12;

            ch15EnemyBullets.push({

                x:90,
                y:150,

                vx:Math.cos(a)*2.7,
                vy:Math.sin(a)*2.7,

                r:7,

                type:"dream",

                wave:true,

                waveTime:
                    i*Math.PI*2/6

            });

        }

    }

else if(type==="dark"){

    let base=
        Math.atan2(
            player.y-150,
            player.x-90
        );

    for(let i=-3;i<=3;i++){

        let ang=
            base+
            i*0.13;

        ch15EnemyBullets.push({

                x:90,
                y:150,

            vx:Math.cos(ang)*3.2,
            vy:Math.sin(ang)*3.2,

            r:8,

            type:"dark",

            darkGlow:true

        });

    }

    let darkSpeeds=[
        1.5,
        2.0,
        2.5,
        3.0,
        3.5,
        4.0,
        4.5
    ];

    for(let i=0;i<10;i++){

        let yOffset=
            (i-4.5)*25;

        for(let j=0;j<7;j++){

            ch15EnemyBullets.push({

                x:ch15Boss.x,

                y:
                    ch15Boss.y+
                    yOffset,

                vx:-darkSpeeds[j],

                vy:0,

                r:30,

                type:"dark",

                darkGlow:true,
                fromBoss: true

            });

        }

    }

    let rot=
        frame*0.04;

    for(let i=0;i<4;i++){

        let ang=
            rot+
            i*Math.PI/2;

        ch15EnemyBullets.push({

                x:90,
                y:150,

            vx:Math.cos(ang)*1.8,
            vy:Math.sin(ang)*1.8,

            r:6,

            type:"dark",

            darkGlow:true

        });

    }

}

}

function chapter15UpdateEnemyBullets(){

    for(let i=ch15EnemyBullets.length-1;i>=0;i--){

        let b=ch15EnemyBullets[i];

        if(!b){

            ch15EnemyBullets.splice(i,1);
            continue;

        }

        if(
            b.homing &&
            b.homingTime>0
        ){

            let targetAngle=
                Math.atan2(
                    player.y-b.y,
                    player.x-b.x
                );

            let currentAngle=
                Math.atan2(
                    b.vy,
                    b.vx
                );

            let diff=
                Math.atan2(
                    Math.sin(
                        targetAngle-currentAngle
                    ),
                    Math.cos(
                        targetAngle-currentAngle
                    )
                );

            let turn=0.018;

            if(diff>turn)
                diff=turn;

            if(diff<-turn)
                diff=-turn;

            currentAngle+=diff;

            let speed=
                Math.hypot(
                    b.vx,
                    b.vy
                );

            b.vx=
                Math.cos(currentAngle)*speed;

            b.vy=
                Math.sin(currentAngle)*speed;

            b.homingTime--;

        }

        if(b.wave){

            b.waveTime+=0.08;

            let speed=
                Math.hypot(
                    b.vx,
                    b.vy
                );

            let angle=
                Math.atan2(
                    b.vy,
                    b.vx
                );

            angle+=
                Math.sin(
                    b.waveTime
                )*0.025;

            b.vx=
                Math.cos(angle)*speed;

            b.vy=
                Math.sin(angle)*speed;

        }

        if(b.gentle){

            b.vx*=0.998;
            b.vy*=0.998;

        }

b.x+=b.vx;
b.y+=b.vy;

if(b.normal){

    for(
        let j=ch15Trash.length-1;
        j>=0;
        j--
    ){

        let e=ch15Trash[j];

        if(
            Math.hypot(
                b.x-e.x,
                b.y-e.y
            )<
            b.r+8
        ){

            e.hp--;

            ch15EnemyBullets.splice(i,1);

            if(e.hp<=0)
                ch15Trash.splice(j,1);

            break;

        }

    }

    if(!ch15EnemyBullets[i])
        continue;

}

if(
    Math.hypot(
        player.x-b.x,
        player.y-b.y
    )<
    b.r+4
){

    ch15PlayerLives--;

    ch15EnemyBullets.splice(i,1);

    if(uhmActive){

if(ch15Boss){
    let maxHp = ch15Boss.maxHp;

    let hpPercent=
        ch15Boss.hp/maxHp;

    if(hpPercent<=0.1){

        ch15Boss.hp=Math.floor(maxHp*0.1);

    }else if(hpPercent<=0.2){

        ch15Boss.hp=Math.floor(maxHp*0.2);

    }else if(hpPercent<=0.3){

        ch15Boss.hp=Math.floor(maxHp*0.3);

    }else if(hpPercent<=0.4){

        ch15Boss.hp=Math.floor(maxHp*0.4);

    }else if(hpPercent<=0.5){

        ch15Boss.hp=Math.floor(maxHp*0.5);

    }else if(hpPercent<=0.6){

        ch15Boss.hp=Math.floor(maxHp*0.6);

    }else if(hpPercent<=0.7){

        ch15Boss.hp=Math.floor(maxHp*0.7);

    }else if(hpPercent<=0.8){

        ch15Boss.hp=Math.floor(maxHp*0.8);

    }else if(hpPercent<=0.9){

        ch15Boss.hp=Math.floor(maxHp*0.9);

    }else{

        ch15Boss.hp=maxHp;
ch15Boss.x=320;
ch15Boss.y=300;

    }

}

        ch15PlayerLives=1;

        player.x=90;
        player.y=300;

        ch15EnemyBullets.length=0;

        ch15EnemyTrash.length=0;

        continue;

    }

    if(ch15PlayerLives<=0){

        chapter15Lose();

        return;

    }

    continue;

}

if (
    (!b.normal && !b.fromBoss && b.x > CH15_SPLIT) ||
    (b.normal && b.x < CH15_SPLIT) ||
    b.x < -50 ||
    b.x > 403 ||
    b.y < -100 ||
    b.y > 700
) {
    ch15EnemyBullets.splice(i, 1);
}

    }

}

function chapter15UpdatePlayerBullets(){

    for(
        let i=ch15PlayerBullets.length-1;
        i>=0;
        i--
    ){

        let b=ch15PlayerBullets[i];

        b.x+=b.vx;
        b.y+=b.vy;

        for(
            let j=ch15EnemyTrash.length-1;
            j>=0;
            j--
        ){

            let e=ch15EnemyTrash[j];

            if(
                Math.hypot(
                    b.x-e.x,
                    b.y-e.y
                )<12
            ){

                e.hp--;

                ch15PlayerBullets.splice(i,1);

if(e.hp<=0){

    ch15EnemyTrash.splice(j,1);

    ch15TrashKills++;

    if(
        Math.floor(ch15TrashKills/100)>
        ch15TrashLifeReward
    ){

        ch15TrashLifeReward=
            Math.floor(ch15TrashKills/100);

if(!uhmActive){
        ch15PlayerLives+=10;
}

    }

}

                break;

            }

        }

        if(!ch15PlayerBullets[i])
            continue;

if(
    ch15Boss &&
    (b.skill || b.trashShot)
){

    if(
        Math.hypot(
            b.x-ch15Boss.x,
            b.y-ch15Boss.y
        )<
        b.r+4
    ){

        ch15Boss.hp--;

        ch15PlayerBullets.splice(i,1);

        if(ch15Boss.hp<=0){

            startBossDialogue(
                parseFloat(ch15Boss.id),
                "defeat"
            );

            ch15EnemyBullets.length=0;

            chapter15NextStage();

            return;

        }

        continue;

    }

}

        if(
            ((b.trashShot && !b.normal && !b.skill) && b.x < CH15_SPLIT) ||
            (b.normal && b.x > CH15_SPLIT) ||
            b.x < -30 ||
            b.x > 430 ||
            b.y < -30 ||
            b.y > 630
        ){

            ch15PlayerBullets.splice(i,1);

        }

    }

}

function chapter15PlayerShoot(){

    if(shotCooldown>0)
        shotCooldown--;

    if(!isShooting || shotCooldown>0)
        return;

    shotCooldown=6;

    let count = 4; 

    for(let i = 0; i < count; i++){

        let offset = (i - (count - 1) / 2) * 12;

        ch15PlayerBullets.push({
            x: player.x + offset,
            y: player.y - 8,
            vx: 0,
            vy: -5.5,
            r: 4,
            normal: true,
            skill: false
        });

    }

}

function chapter15Skill(){

    if(ch15SkillCooldown<=0){

        ch15SkillCooldown=300;
        ch15SkillFlash=20;

        for(
            let i=ch15EnemyBullets.length-1;
            i>=0;
            i--
        ){

            let b=ch15EnemyBullets[i];

            if(b.x<CH15_SPLIT){

                ch15EnemyBullets.splice(i,1);

            }

        }

        let bossType=
            ch15Boss?
            ch15Boss.type:
            "star";

        for(let i=0;i<18;i++){

            let a=
                -Math.PI/2+
                (i-8.5)*0.10;

            ch15PlayerBullets.push({

                x:200,
                y:600,

                vx:Math.cos(a)*5.5,
                vy:Math.sin(a)*5.5,

                r:6,

                star:true,

                skill:true

            });

        }

        for(let i=0;i<5;i++){

            ch15PlayerBullets.push({

                x:player.x+10,
                y:
                    player.y+
                    (i-2)*10,

                vx:4.5,

                vy:
                    (i-2)*0.18,

                r:7,

                vine:true,

                skill:true

            });

        }

        return;

    }

    if(ch15SkillCooldown2<=0){

        ch15SkillCooldown2=600;
        ch15SkillFlash=20;

        for(
            let i=ch15EnemyBullets.length-1;
            i>=0;
            i--
        ){

            let b=ch15EnemyBullets[i];

            if(b.x<CH15_SPLIT){

                ch15EnemyBullets.splice(i,1);

            }

        }

        for(let i=0;i<45;i++){

            let a=
                -Math.PI/2+
                (i-22)*0.045;

            ch15PlayerBullets.push({

                x:200,
                y:600,

                vx:Math.cos(a)*6,
                vy:Math.sin(a)*6,

                r:6,

                star:true,

                skill:true

            });

        }

        for(let i=0;i<15;i++){

            ch15PlayerBullets.push({

                x:player.x+10,

                y:
                    player.y+
                    (i-7)*9,

                vx:
                    4.5+
                    i%3*0.5,

                vy:
                    (i-7)*0.12,

                r:7,

                vine:true,

                skill:true

            });

        }

        return;

    }

    if(ch15SkillCooldown3<=0){

        ch15SkillCooldown3=1200;
        ch15SkillFlash=20;

        for(
            let i=ch15EnemyBullets.length-1;
            i>=0;
            i--
        ){

            let b=ch15EnemyBullets[i];

            if(b.x<CH15_SPLIT){

                ch15EnemyBullets.splice(i,1);

            }

        }

        for(let i=0;i<80;i++){

            let a=
                -Math.PI/2+
                (i-39.5)*0.035;

            let speed=
                5.5+
                (i%4)*0.5;

            ch15PlayerBullets.push({

                x:200,
                y:600,

                vx:Math.cos(a)*speed,
                vy:Math.sin(a)*speed,

                r:7,

                star:true,

                skill:true

            });

        }

        for(let i=0;i<30;i++){

            let offset=
                (i-14.5)*6;

            ch15PlayerBullets.push({

                x:player.x+10,

                y:
                    player.y+
                    offset,

                vx:
                    4.5+
                    (i%5)*0.4,

                vy:
                    offset*0.015,

                r:8,

                vine:true,

                skill:true

            });

        }

        for(let i=0;i<20;i++){

            let a=
                i*Math.PI*2/20;

            ch15PlayerBullets.push({

                x:200,
                y:600,

                vx:Math.cos(a)*4,
                vy:Math.sin(a)*4,

                r:6,

                star:true,

                skill:true

            });

        }

    }

}

function chapter15UpdateTrash(){

for(
    let i=ch15Trash.length-1;
    i>=0;
    i--
){

    let e=ch15Trash[i];

    e.y+=e.vy;

    e.fireTimer--;

    if(
        e.fireTimer<=0 &&
        ch15Boss
    ){

        e.fireTimer=
            70+
            Math.random()*80;

        let a=Math.atan2(
            ch15Boss.y-e.y,
            ch15Boss.x-e.x
        );

        ch15PlayerBullets.push({

            x:e.x,
            y:e.y,

            vx:Math.cos(a)*2.5,
            vy:Math.sin(a)*2.5,

            r:3,

            trashShot:true

        });

    }

    if(e.y>630){

        ch15Trash.splice(i,1);

    }

}

    for(
        let i=ch15EnemyTrash.length-1;
        i>=0;
        i--
    ){

        let e=ch15EnemyTrash[i];

        e.x+=e.vx;
        e.y+=e.vy;

        if(e.x<225 || e.x>375)
            e.vx*=-1;

        e.fireTimer--;

        if(e.fireTimer<=0){

            e.fireTimer=
                70+
                Math.random()*80;

            let a=Math.atan2(
                player.y-e.y,
                player.x-e.x
            );

            ch15EnemyBullets.push({

                x:e.x,
                y:e.y,

                vx:Math.cos(a)*2.5,
                vy:Math.sin(a)*2.5,

                r:3,

                type:"trash",

                life:600

            });

        }

        if(e.y>630){

            ch15EnemyTrash.splice(i,1);

        }

    }

}

function chapter15UpdateTransition(){

    if(!ch15Transition)
        return;

    ch15Transition=false;

        stage=ch15NextStageValue;

        ch15NextStageValue=null;

        ch15StageTimer=0;
        ch15BossTimer=0;

        ch15PlayerBullets.length=0;
        ch15EnemyBullets.length=0;
        ch15Trash.length=0;
        ch15EnemyTrash.length=0;

        player.x=90;
        player.y=300;

        let data=chapter15CurrentBoss();

        if(!data){

            chapter15Lose();

            return;

        }

        ch15Boss={

            id:data.id,

            name:data.name,
            img:data.img,
            type:data.type,

            x:320,
            y:300,

            hp:data.hp,
            maxHp:data.hp,

aiLevel:
    Math.min(
        7,
        Math.max(
            1,
            Math.floor(
                parseFloat(stage)
            )
        )
    ),

            fireTimer:0,
            dodgeTimer:0,
            dodgeDir:1,

            skillTimer:
                100+
                Math.random()*100,

            moveTimer:0,
            moveTargetX:320,
            moveTargetY:300

        };

        startBossDialogue(parseFloat(ch15Boss.id),"encounter");

}

function updateChapter15(){

    if(!chapter15Mode)
        return;

    if(ch15Transition){

        chapter15UpdateTransition();

        return;

    }

    ch15StageTimer++;
    ch15BossTimer++;

if(ch15SkillCooldown>0)
    ch15SkillCooldown--;

if(ch15SkillCooldown2>0)
    ch15SkillCooldown2--;

if(ch15SkillCooldown3>0)
    ch15SkillCooldown3--;

    if(ch15SkillFlash>0)
        ch15SkillFlash--;

    if(frame%90===0)
        chapter15SpawnPlayerTrash();

if(
    frame%
    Math.max(
        35,
        90-ch15Boss.aiLevel*8
    )===0
)
    chapter15SpawnEnemyTrash();

    if(moveUp)
        player.y-=player.speed;

    if(moveDown)
        player.y+=player.speed;

    if(moveLeft)
        player.x-=player.speed;

    if(moveRight)
        player.x+=player.speed;

    player.x=Math.max(
        16,
        Math.min(
            CH15_SPLIT-16,
            player.x
        )
    );

    player.y=Math.max(
        16,
        Math.min(
            584,
            player.y
        )
    );

    chapter15PlayerShoot();

    chapter15EnemyMove();

    chapter15EnemyDodge();

    chapter15EnemyShoot();

    chapter15BossPattern();

    chapter15UpdateTrash();

    chapter15UpdatePlayerBullets();

    chapter15UpdateEnemyBullets();

    applyCharacterStats(); 

    if(ch15Boss){

        ch15Boss.x=Math.max(
            CH15_SPLIT+20,
            Math.min(
                380,
                ch15Boss.x
            )
        );

        ch15Boss.y=Math.max(
            20,
            Math.min(
                580,
                ch15Boss.y
            )
        );

    }

}

function chapter15NextStage(){

    ch15EnemyBullets.length=0;
    ch15PlayerBullets.length=0;
    ch15Trash.length=0;
    ch15EnemyTrash.length=0;

    ch15BossTimer=0;
    ch15StageTimer=0;

    if(stage===1.5){

        ch15NextStageValue=2.5;

    }

    else if(stage===2.5){

        ch15NextStageValue=3.5;

    }

    else if(stage===3.5){

        ch15NextStageValue=4.5;

    }

    else if(stage===4.5){

        ch15NextStageValue=5.5;

    }

    else if(stage===5.5){

        ch15NextStageValue=6.5;

    }

else if(stage===6.5){

    chapter15Win();

    return;

}

    else if(stage===9){

        chapter15ExtraWin();

        return;

    }

    else{

        return;

    }

    ch15Transition=true;

}

function chapter15Lose(){

    chapter15Mode=false;

    gameOver=true;

    alert(
        "GAME OVER"
    );

}

function chapter15Win(){
    localStorage.setItem("ua_extra1_5","1");
    chapter15Mode=false;

    gameOver=true;

    alert(
        "VICTORY"
    );

}

function chapter15ExtraWin(){
    localStorage.setItem("ua_stage_1_5","1");
    chapter15Mode=false;

    gameOver=true;

    alert(
        "EXTRA VICTORY"
    );

}

function drawChapter15Bullet(b){

    ctx.save();

    if(b.star){

        ctx.fillStyle="#fff";
        ctx.shadowColor="#fff";
        ctx.shadowBlur=8;

        ctx.beginPath();

        for(let i=0;i<10;i++){

            let a=
                -Math.PI/2+
                i*Math.PI/5;

            let r=
                i%2===0?
                b.r:
                b.r*0.4;

            let x=
                b.x+
                Math.cos(a)*r;

            let y=
                b.y+
                Math.sin(a)*r;

            if(i===0)
                ctx.moveTo(x,y);
            else
                ctx.lineTo(x,y);

        }

        ctx.closePath();

        ctx.fill();

    }

    else if(b.vine){

        ctx.strokeStyle="#6cff75";
        ctx.lineWidth=5;
        ctx.shadowColor="#6cff75";
        ctx.shadowBlur=8;

        ctx.beginPath();

        ctx.moveTo(
            b.x,
            b.y
        );

        ctx.lineTo(
            b.x-22,
            b.y-
            Math.sin(
                frame*0.15+b.y
            )*10
        );

        ctx.stroke();

    }

    else{

        if(b.type==="night")
            ctx.fillStyle="#25203d";

        else if(b.type==="blood")
            ctx.fillStyle="#b00035";

        else if(b.type==="star")
            ctx.fillStyle="#fff56b";

        else if(b.type==="gentle")
            ctx.fillStyle="#c9f7ff";

        else if(b.type==="chase")
            ctx.fillStyle="#ff8ccf";

        else if(b.type==="dream")
            ctx.fillStyle="#b38cff";

        else if(b.type==="dark")
            ctx.fillStyle="#25203d";

        else
            ctx.fillStyle="#fff";

        ctx.shadowColor=ctx.fillStyle;

        ctx.shadowBlur=
            b.darkGlow?
            14:
            5;

        ctx.beginPath();

        ctx.arc(
            b.x,
            b.y,
            b.r,
            0,
            Math.PI*2
        );

        ctx.fill();

    }

    ctx.restore();

}

function drawChapter15(){
    if(ch15Boss && ch15Boss.name === "Naruya" && ch15Boss.hp < Math.floor(ch15Boss.maxHp * 0.5)){
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    else if(stage === 1.5 || stage === 2.5 || stage === 3.5){
        ctx.drawImage(
            imgNightForest,
            0,
            0,
            canvas.width,
            canvas.height
        );
    }
    else if(stage === 4.5 || stage === 5.5 || stage === 6.5 || stage === 9){
        ctx.drawImage(
            imgDream,
            0,
            0,
            canvas.width,
            canvas.height
        );
    }
    else{
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    ctx.fillStyle="#888";

    ctx.fillRect(
        CH15_SPLIT-1,
        0,
        2,
        canvas.height
    );

    for(const e of ch15Trash){

        ctx.fillStyle="#4ba3ff";

        ctx.beginPath();

        ctx.arc(
            e.x,
            e.y,
            8,
            0,
            Math.PI*2
        );

        ctx.fill();

    }

    for(const e of ch15EnemyTrash){

        ctx.fillStyle="#ff5555";

        ctx.beginPath();

        ctx.arc(
            e.x,
            e.y,
            8,
            0,
            Math.PI*2
        );

        ctx.fill();

    }

    for(const b of ch15PlayerBullets)
        drawChapter15Bullet(b);

    for(const b of ch15EnemyBullets)
        drawChapter15Bullet(b);

    if(playableImg){

        ctx.drawImage(
            playableImg,

            player.x-16,
            player.y-16,

            32,
            32
        );

    }else{

        ctx.fillStyle="#fff";

        ctx.beginPath();

        ctx.arc(
            player.x,
            player.y,
            8,
            0,
            Math.PI*2
        );

        ctx.fill();

    }

if(ch15Boss){

    if(
        ch15Boss.name==="Velsira" &&
        ch15Boss.dodgeTimer>0
    ){

        ctx.save();

        ctx.translate(
            ch15Boss.x,
            ch15Boss.y
        );

        let s=0.42;

        ctx.scale(s,s);

        ctx.save();

        ctx.scale(-1,1);

        ctx.drawImage(
            ch15Boss.img,
            -48,
            -48,
            96,
            96
        );

        ctx.restore();

        ctx.drawImage(
            ch15Boss.img,
            -48,
            -48,
            96,
            96
        );

        ctx.fillStyle="#000";

        ctx.beginPath();

        ctx.arc(
            0,
            5,
            25,
            0,
            Math.PI*2
        );

        ctx.fill();

        ctx.beginPath();

        ctx.moveTo(-18,-12);
        ctx.lineTo(-28,-38);
        ctx.lineTo(-5,-20);

        ctx.closePath();
        ctx.fill();

        ctx.beginPath();

        ctx.moveTo(18,-12);
        ctx.lineTo(28,-38);
        ctx.lineTo(5,-20);

        ctx.closePath();
        ctx.fill();

        ctx.restore();

    }else{

        ctx.drawImage(
            ch15Boss.img,
            ch15Boss.x-16,
            ch15Boss.y-16,
            32,
            32
        );

    }

}

    if(ch15Boss){

        ctx.fillStyle="#333";

        ctx.fillRect(
            235,
            18,
            145,
            10
        );

        ctx.fillStyle="#ff4444";

        ctx.fillRect(
            235,
            18,
            145*
            Math.max(
                0,
                ch15Boss.hp/
                ch15Boss.maxHp
            ),
            10
        );

    }

    ctx.fillStyle="#fff";

    ctx.font="14px monospace";

    ctx.textAlign="left";

    ctx.fillText(
        "Merivelle",
        10,
        20
    );

    ctx.fillText(
        "HP: "+
        ch15PlayerLives,
        10,
        40
    );

ctx.fillText(
    "SKILL: "+
    (
        Math.ceil(
            ch15SkillCooldown/60
        )+"s"
    ),
    10,
    60
);

ctx.fillText(
    "SKILL 2: "+
    (
        Math.ceil(
            ch15SkillCooldown2/60
        )+"s"
    ),
    10,
    80
);

ctx.fillText(
    "SKILL 3: "+
    (
        Math.ceil(
            ch15SkillCooldown3/60
        )+"s"
    ),
    10,
    100
);

ctx.fillText(
    "TRASH KILLS: "+ch15TrashKills,
    10,
    120
);

if(!uhmActive){

ctx.fillText(
    "NEXT +10 LIVES: "+
    ((Math.floor(ch15TrashKills/100)+1)*100),
    10,
    140
);

}

    ctx.textAlign="right";

    ctx.fillText(
        ch15Boss?
        ch15Boss.name:
        "ENEMY",
        390,
        20
    );

    ctx.fillText(
        "HP: "+
        (
            ch15Boss?
            Math.max(
                0,
                Math.ceil(
                    ch15Boss.hp
                )
            ):
            0
        ),
        390,
        40
    );

    ctx.textAlign="center";

    ctx.font="bold 18px monospace";

ctx.fillText(
    "CHAPTER 1.5  •  "+
    getStageTitle(stage),
    200,
    585
);

    if(ch15SkillFlash>0){

        ctx.fillStyle=
            "rgba(255,255,255,"+
            (
                ch15SkillFlash/20*
                0.35
            )+
            ")";

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

    }

    if(ch15Transition){

        ctx.fillStyle="#000";

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

    }

    if(dialogueActive){

        let line=dialogueLines[dialogueIndex];

        if(line){

            let speaker=line[0];
            let text=line[1];

            ctx.save();

            ctx.fillStyle="rgba(0,0,0,0.9)";

            ctx.fillRect(
                15,
                canvas.height-150,
                canvas.width-30,
                125
            );

            ctx.strokeStyle="#fff";
            ctx.lineWidth=2;

            ctx.strokeRect(
                15,
                canvas.height-150,
                canvas.width-30,
                125
            );

            ctx.fillStyle="#fff";
            ctx.font="bold 18px monospace";
            ctx.textAlign="left";

            ctx.fillText(
                speaker,
                30,
                canvas.height-130
            );

            ctx.font="15px monospace";
            ctx.textAlign="left";

            let maxWidth=canvas.width-60;

            let words=text.split(" ");
            let lines=[];
            let current="";

            for(let word of words){

                let test=
                    current?
                    current+" "+word:
                    word;

                if(
                    ctx.measureText(test).width>
                    maxWidth
                ){

                    if(current)
                        lines.push(current);

                    current=word;

                }else{

                    current=test;

                }

            }

            if(current)
                lines.push(current);

            let textY=canvas.height-110;

            for(let i=0;i<lines.length;i++){

                ctx.fillText(
                    lines[i],
                    30,
                    textY+i*20
                );

            }

            ctx.restore();

        }

    }

}
