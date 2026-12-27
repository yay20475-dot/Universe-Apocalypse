function updateBossPatterns(){
if(!boss) return;

    if(stage===1){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?360:180);

    if(cycle<180){

        if(frame%20===0){

            for(let i=0;i<6;i++){

                enemyBullets.push({

                    x:40+i*64,
                    y:-20,

                    vx:0,
                    vy:5,

                    r:5

                });

            }

        }

}

    else{

        if(frame%50===0){

            let spin=frame*0.04;

            for(let i=0;i<5;i++){

                let a1=spin+i*Math.PI*2/5;
                let a2=spin+((i+2)%5)*Math.PI*2/5;

                for(let t=0;t<=1;t+=0.08){

                    enemyBullets.push({

                        x:boss.x+
                            (Math.cos(a1)*(1-t)+Math.cos(a2)*t)*70,

                        y:boss.y+
                            (Math.sin(a1)*(1-t)+Math.sin(a2)*t)*70,

                        vx:0,
                        vy:2.8,

                        r:5

                    });

                }

            }

        }

}

    }

else if(stage===2){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle < 300) {
        boss.currentPattern = 1;
    } else if(cycle < 600) {
        boss.currentPattern = 2;
    } else {
        boss.currentPattern = 3;
    }

    if(cycle<300){
    if(frame%45===0){

        for(let i=0;i<2;i++){

            let a=i*Math.PI;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*3,
                vy:Math.sin(a)*3,

                rewrite:60,

                r:10

            });

        }

    }

for(let b of enemyBullets){
    if(
        b.x>=0 &&
        b.x<=canvas.width &&
        b.y<=canvas.height &&
        b.rewrite
    ){
        b.rewrite--;

        if(b.rewrite===0){
            let ang=Math.atan2(
                player.y-b.y,
                player.x-b.x
            );

            let sp=Math.hypot(b.vx,b.vy);

            b.vx=Math.cos(ang)*sp;
            b.vy=Math.sin(ang)*sp;
        }
    }
}
}
    else if(cycle<600){
        if(frame%20===0){

            enemyBullets.push({

                x:-8,
                y:Math.random()*canvas.height,

                vx:3,
                vy:0,

                r:3,
color:"green"

            });

            enemyBullets.push({

                x:canvas.width+8,
                y:Math.random()*canvas.height,

                vx:-3,
                vy:0,

                r:3,
color:"green"

            });

        }

}
    else{
        if(frame%12===0){

            let y=
                80+
                Math.random()*
                (canvas.height-160);

            for(let i=0;i<5;i++){

                enemyBullets.push({

                    x:
                        -15-i*25,

                    y:
                        y+i*8,

                    vx:4,

                    vy:
                        (player.y-y)*0.003,

                    r:6

                });

                enemyBullets.push({

                    x:
                        canvas.width+
                        15+
                        i*25,

                    y:
                        y-i*8,

                    vx:-4,

                    vy:
                        (player.y-y)*0.003,

                    r:6

                });

            }

        }

        if(frame%20===0){

            let x=
                Math.random()*
                canvas.width;

            enemyBullets.push({

                x:x,

                y:-15,

                vx:
                    (Math.random()-0.5)*2,

                vy:4,

                r:5

            });

        }

        if(frame%5===0){

            let y=
                170+
                Math.sin(frame*0.065)*150;

            for(let i=0;i<3;i++){

                enemyBullets.push({

                    x:
                        boss.x+i*12,

                    y:
                        y+i*25,

                    vx:-4.8-i*0.25,

                    vy:
                        Math.sin(frame*0.04+i)*0.7,

                    r:4,
                    color:"blue"

                });

            }

        }

        if(frame%10===0){

            let y=
                280+
                Math.sin(frame*0.05+2)*120;

            enemyBullets.push({

                x:
                    canvas.width+10,

                y:y,

                vx:-3.8,

                vy:0,

                r:3,
                    color:"blue"

            });

        }

}
}

else if(stage===3){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?420:boss.hp<=Math.floor(boss.maxHp*0.6)?300:180);

        if(cycle<180){

            if(frame%20===0){

                for(let i=0;i<18;i++){

                    let a=i*Math.PI*2/18;

                    enemyBullets.push({
                        x:boss.x,
                        y:boss.y,
                        vx:Math.cos(a)*2.5,
                        vy:Math.sin(a)*2.5,
                        r:5
                    });

                }

            }

        }

else if(cycle<300){

if(frame%20===0){

    let shot=Math.floor(frame/20)%2;
    let total=shot===0?4:5;

    let a=Math.atan2(
        player.y-boss.y,
        player.x-boss.x
    );

    for(let i=0;i<total;i++){

        let angle=a+(i-(total-1)/2)*0.2;

        enemyBullets.push({
            x:boss.x,
            y:boss.y,
            vx:Math.cos(angle)*3,
            vy:Math.sin(angle)*3,
            r:9
        });

        enemyBullets.push({
            x:boss.x,
            y:boss.y,
            vx:Math.cos(angle)*5,
            vy:Math.sin(angle)*5,
            r:9
        });

    }

}

        }

    else{

        if(frame%20===0){

            let spin=frame*0.07;

            for(let i=0;i<64;i++){

                let a=spin+i*Math.PI*2/64;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2,
                    vy:Math.sin(a)*2,

                    r:4

                });

            }

        }

        }

}

else if(stage===4){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){

        if(frame%22===0){

            let x=
                Math.random()*
                canvas.width;

            for(let i=0;i<35;i++){

                enemyBullets.push({

                    x:x,
                    y:-i*14,

                    vx:0,
                    vy:7,

                    r:6

                });

            }

        }

    }

    else if(cycle<600){

        if(frame%50===0){

            let side=
                Math.random()<0.5
                ?-1
                :1;

            for(let i=0;i<3;i++){

                enemyBullets.push({

                    x:
                        boss.x+
                        side*(25+i*18),

                    y:
                        boss.y+
                        i*18,

                    vx:
                        side*(1.2+i*0.3),

                    vy:2.5,

                    r:5

                });

            }

        }
    if(skillTimer===0){
        if(frame%20===0){

            let x=
                Math.random()*
                canvas.width;

            enemies.push({

                x:x,

                y:-15,

                w:10,
                h:10,

                hp:10,

                speed:2,

                vx:0,
                vy:2,

                canShoot:
                    Math.random()<0.25

            });
}
        }
        for(let e of enemies){
if(e.canShoot && frame%30===0 && skillTimer===0){

            let spin=frame*0.15;

            for(let i=0;i<2;i++){

                let a=spin+i*Math.PI;

                enemyBullets.push({

                    x:e.x,
                    y:e.y,

                    vx:Math.cos(a)*2,
                    vy:Math.sin(a)*2,

                    r:3

                });

            }

    }
    }
}

    else{

        if(frame%10===0){

            enemyBullets.push({

                x:Math.random()*canvas.width,

                y:
                    50+
                    Math.random()*
                    (canvas.height-100),

                vx:0,
                vy:0,

                r:10,

luck:60

            });

        }

}

}

else if(stage===5){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?720:boss.hp<=Math.floor(boss.maxHp*0.6)?480:240);

    if(cycle<240){

let spin = frame * 0.08;

        if(frame%20===0){

            for(let i=0;i<8;i++){

let a = spin + i*Math.PI*2/8;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*4,
                    vy:Math.sin(a)*4,

                    r:6

                });

            }

        }

    }

    else if(cycle<480){

        if(frame%30===0){

            let gap=Math.floor(Math.random()*8);

            for(let i=0;i<8;i++){

                if(i===gap || i===gap+1) continue;

                let x=25+i*50;

                for(let j=0;j<10;j++){

                    enemyBullets.push({

                        x:x,
                        y:-j*36,

                        vx:0,
                        vy:3.2,

                        r:6

                    });

                }

            }

        }

    }

    else{

        if(frame%10===0){

let spin = frame * 0.1;

            for(let i=0;i<8;i++){

let a = spin + i*Math.PI/4;

                for(let k=0;k<8;k++){

                    enemyBullets.push({

                        x:boss.x+Math.cos(a)*k*18,
                        y:boss.y+Math.sin(a)*k*18,

                        vx:Math.cos(a)*4,
                        vy:Math.sin(a)*4,

                        r:4

                    });

                }

            }

        }

    }

}

else if(stage===6){
    if(boss.hp<=Math.floor(boss.maxHp*0.1) && !serialDeath){
        serialDeath=true;
        frame=0;
    }

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.2)?1380:boss.hp<=Math.floor(boss.maxHp*0.4)?1080:boss.hp<=Math.floor(boss.maxHp*0.6)?780:boss.hp<=Math.floor(boss.maxHp*0.8)?480:300);

    if(cycle<300){

        if(frame%18===0){

            let spin=frame*0.05;

            for(let i=0;i<24;i++){

                let a=spin+i*Math.PI*2/24;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*2.4,
                    vy:Math.sin(a)*2.4,
                    r:5
                });

            }

        }

    }

    else if(cycle<480){

        if(frame%1===0){

            let gap=Math.floor(Math.random()*8);

            for(let i=0;i<4;i++){

                if(i===gap || i===gap+1) continue;

                let x=50+i*100;

                for(let j=0;j<10;j++){

                    enemyBullets.push({

                        x:x,
                        y:-j*36,

                        vx:0,
                        vy:10,

                        r:6

                    });

                }

            }

        }

}

else if(cycle<780){

        if(frame%12===0){

            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );

            for(let i=-5;i<=5;i++){

                let a=base+i*0.14;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*4.2,
                    vy:Math.sin(a)*4.2,
                    r:6
                });

            }

        }

        if(frame%40===0){

            for(let i=0;i<16;i++){

                let a=i*Math.PI*2/16;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*2,
                    vy:Math.sin(a)*2,
                    r:4
                });

            }

        }

}
else if(cycle<1080){

        if(frame%12===0){

            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );

            for(let i=-5;i<=5;i++){

                let a=base+i*0.14;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*4.2,
                    vy:Math.sin(a)*4.2,
                    r:6
                });

            }

        }

            if(frame%1===0){

                let base=Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

                    enemyBullets.push({
                        x:boss.x,
                        y:boss.y,
                        vx:Math.cos(base)*6,
                        vy:Math.sin(base)*6,
                        r:7
                    });

                }
}

    else{
if(!serialDeath){
        if(frame%1===0){
            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );
            for(let i = 0; i < 2; i++){

                let a = base +
                frame * 0.15 *
                (i === 0 ? 1 : -1);

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*5,
                    vy:Math.sin(a)*5,

                    r:5

                });

            }
        }
        }
if(serialDeath){
    if(cycle%5===0){
    let shot=Math.floor(frame/5)%2;
    let bulletRadius=shot===0?5:9;
        let angle=Math.random()*Math.PI*2;

        for(let i=0;i<64;i++){

            let a=angle+i*Math.PI*2/64;

            enemyBullets.push({
            x:boss.x,
            y:boss.y,
                vx:Math.cos(a)*10,
                vy:Math.sin(a)*10,
                r:bulletRadius
            });

        }

}
}
}
}

else if(stage===7){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?360:180);

    if(cycle<180){

    if(frame%50===0){

        let slashY=Math.random()*250+150;

        for(let i=0;i<30;i++){

            enemyBullets.push({

                x:100-i*15,
                y:slashY,

                vx:3,
                vy:0,

                r:6

            });

        }

    }

        if(frame%45===0){

            let spin=frame*0.08;

            for(let i=0;i<16;i++){

                let a=spin+i*Math.PI*2/16;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2.5,
                    vy:Math.sin(a)*2.5,

                    r:5

                });

            }

        }

    }

else{

        if(frame%50===0){

            let startY=-50;

            for(let i=0;i<30;i++){

                enemyBullets.push({

                    x:i*15,
                    y:startY+i*15,
                    vx:3.5,
                    vy:3.5,
                    r:6

                });

            }

        }

        if(frame%35===0){

            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );

            for(let i=-4;i<=4;i++){

                let a=base+i*0.12;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*3.8,
                    vy:Math.sin(a)*3.8,

                    r:5

                });

            }

        }

    }

}

else if(stage===8){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.1)?1800:boss.hp<=Math.floor(boss.maxHp*0.2)?1620:boss.hp<=Math.floor(boss.maxHp*0.3)?1440:boss.hp<=Math.floor(boss.maxHp*0.4)?1260:boss.hp<=Math.floor(boss.maxHp*0.5)?1080:boss.hp<=Math.floor(boss.maxHp*0.6)?900:boss.hp<=Math.floor(boss.maxHp*0.7)?720:boss.hp<=Math.floor(boss.maxHp*0.8)?540:boss.hp<=Math.floor(boss.maxHp*0.9)?360:180);

    if(cycle<180){

        if(frame%15===0){

            let y=Math.random()*canvas.height;

            for(let i=0;i<40;i++){

                enemyBullets.push({
                    x:-i*12,
                    y:y,
                    vx:5,
                    vy:0,
                    r:6
                });

            }

        }

    }

    else if(cycle<360){

        if(frame%25===0){

            for(let i=0;i<40;i++){

                enemyBullets.push({
                    x:i*12,
                    y:-60+i*12,
                    vx:5,
                    vy:5,
                    r:6
                });

            }

        }

    }

    else if(cycle<540){

        if(frame%25===0){

            for(let i=0;i<40;i++){

                enemyBullets.push({
                    x:i*12,
                    y:canvas.height+60-i*12,
                    vx:5,
                    vy:-5,
                    r:6
                });

            }

        }

        if(frame%8===0){

            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );

            for(let i=-2;i<=2;i++){

                let a=base+i*0.08;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*5,
                    vy:Math.sin(a)*5,
                    r:4
                });

            }

        }

    }

    else if(cycle<720){

        if(frame%30===0){

            let y1=
                80+
                Math.random()*120;

            let y2=
                canvas.height-80-
                Math.random()*120;

            for(let i=0;i<35;i++){

                enemyBullets.push({

                    x:-i*14,
                    y:y1,

                    vx:7,
                    vy:0,

                    r:6

                });

                enemyBullets.push({

                    x:canvas.width+i*14,
                    y:y2,

                    vx:-7,
                    vy:0,

                    r:6

                });

            }

        }

    }

    else if(cycle<900){

        if(frame%22===0){

            let x=
                Math.random()*
                canvas.width;

            for(let i=0;i<35;i++){

                enemyBullets.push({

                    x:x,
                    y:-i*14,

                    vx:0,
                    vy:7,

                    r:6

                });

            }

        }

    }

    else if(cycle<1080){

        if(frame%30===0){

            for(let i=0;i<35;i++){

                enemyBullets.push({

                    x:-i*13,
                    y:-i*13,

                    vx:5,
                    vy:5,

                    r:6

                });

                enemyBullets.push({

                    x:canvas.width+i*13,
                    y:-i*13,

                    vx:-5,
                    vy:5,

                    r:6

                });

            }

        }

    }

    else if(cycle<1260){

        if(frame%24===0){

            let base=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

            for(let i=-6;i<=6;i++){

                let a=
                    base+i*0.08;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*5,
                    vy:Math.sin(a)*5,

                    r:5

                });

            }

        }

    }

    else if(cycle<1440){

        if(frame%28===0){

            let y=
                40+
                Math.random()*
                (canvas.height-80);

            for(let i=-1;i<=1;i++){

                enemyBullets.push({

                    x:-80,
                    y:y+i*14,

                    vx:7,
                    vy:0,

                    r:5

                });

            }

        }

    }

    else if(cycle<1620){

        if(frame%20===0){

            let angle=
                frame*0.12;

            for(let i=0;i<12;i++){

                let a=
                    angle+
                    i*Math.PI*2/12;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*4,
                    vy:Math.sin(a)*4,

                    r:6

                });

            }

        }

    }

    else{

        if(frame%12===0){

            let y=
                Math.random()*
                canvas.height;

            for(let i=0;i<30;i++){

                enemyBullets.push({

                    x:-i*15,
                    y:y,

                    vx:5,
                    vy:0,

                    r:5

                });

            }

            if(frame%24===0){

                for(let i=0;i<30;i++){

                    enemyBullets.push({

                        x:i*15,
                        y:-i*15,

                        vx:6,
                        vy:6,

                        r:5

                    });

                }

            }

        }

    }

}

else if(stage===10){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?360:180);

if(cycle<180){

        if(frame%90===0){

            let dx=player.x-boss.x;
            let dy=player.y-boss.y;

            let len=Math.hypot(dx,dy)||1;

            let vx=dx/len*5;
            let vy=dy/len*5;

            for(let i=0;i<18;i++){

                enemyBullets.push({

                    x:boss.x-vx*i*2,
                    y:boss.y-vy*i*2,

                    vx:vx,
                    vy:vy,

                    r:6

                });

            }

        }

        if(frame%18===0){

            let gap=Math.floor(Math.random()*8);

            for(let i=0;i<4;i++){

                if(i===gap || i===gap+1) continue;

                let x=50+i*100;

                for(let j=0;j<10;j++){

                    enemyBullets.push({

                        x:x,
                        y:-j*36,

                        vx:0,
                        vy:10,

                        r:6

                    });

                }

            }

            }

        }

    else{

    if(frame%5===0){

        let spin = frame * 0.05;

        for(let t=0;t<1;t++){

            let a = spin + t*Math.PI/2;

            for(let i=0;i<12;i++){

                enemyBullets.push({

                    x:boss.x + Math.cos(a)*i*5,
                    y:boss.y + Math.sin(a)*i*5,

                    vx:Math.cos(a)*6,
                    vy:Math.sin(a)*6,

                    r:5

                });

            }

        }

    }

    if(frame%25===0){

        for(let i=0;i<18;i++){

            let a=i*Math.PI*2/18;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                angle:a,
                orbit:90,

                vx:0,
                vy:0,

                r:5

            });

        }

    }
}

}

else if(stage===11){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?540:boss.hp<=Math.floor(boss.maxHp*0.6)?360:180);

if(cycle<180){

        if(frame%10===0){

            let spin=frame*0.15;

            for(let i=0;i<4;i++){

                let a=spin+i*Math.PI/2;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2.2,
                    vy:Math.sin(a)*2.2,

                    r:3

                });

            }

        }

}

    else if(cycle<360){
        if(frame%60===0){

            for(let s=0;s<3;s++){

                let cx=40+s*160;

                let base=Math.PI/2;

                for(let i=0;i<7;i++){

                    enemyBullets.push({

                        x:cx,
                        y:-40-i*8,

                        vx:0,
                        vy:3.5,

                        r:4

                    });

                }

                for(let i=0;i<13;i++){

                    let a=-0.15+i*0.14;
                    let rr=24+i*2;

                    enemyBullets.push({

                        x:cx+Math.cos(base+a)*rr,
                        y:-40+Math.sin(base+a)*rr,

                        vx:0,
                        vy:3.5,

                        r:5

                    });

                }

            }

        }

    }
    else{
if(frame%50===0){

let base=Math.atan2(
player.y-boss.y,
player.x-boss.x
);

for(let side=-1;side<=1;side+=2){

let off=side*Math.PI/2;

for(let i=0;i<8;i++){

let ox=Math.cos(base+off)*i*8;
let oy=Math.sin(base+off)*i*8;

enemyBullets.push({
x:boss.x+ox,
y:boss.y+oy,
vx:Math.cos(base)*2.8,
vy:Math.sin(base)*2.8,
r:4
});

}

for(let i=0;i<14;i++){

let a=-0.2+i*0.13;

let rr=28+i*2;

let ox=
Math.cos(base+off+a)*rr+
Math.cos(base+off)*56;

let oy=
Math.sin(base+off+a)*rr+
Math.sin(base+off)*56;

enemyBullets.push({
x:boss.x+ox,
y:boss.y+oy,
vx:Math.cos(base)*2.8,
vy:Math.sin(base)*2.8,
r:5
});
}
}

}

}

}

else if(stage===12){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?540:boss.hp<=Math.floor(boss.maxHp*0.6)?360:180);

if(cycle<180){

        if(frame%20===0){

            let base=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

            for(let i=-4;i<=4;i++){

                let a=
                    base+
                    i*0.13;

                let speed=
                    3.2+
                    Math.abs(i)*0.25;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*speed,
                    vy:Math.sin(a)*speed,

                    r:7,
                    color:"red"

                });

            }

        }

        if(frame%5===0){

            let y=
                170+
                Math.sin(frame*0.065)*150;

            for(let i=0;i<3;i++){

                enemyBullets.push({

                    x:
                        boss.x+i*12,

                    y:
                        y+i*25,

                    vx:-4.8-i*0.25,

                    vy:
                        Math.sin(frame*0.04+i)*0.7,

                    r:4,
                    color:"blue"

                });

            }

        }

        if(frame%10===0){

            let y=
                280+
                Math.sin(frame*0.05+2)*120;

            enemyBullets.push({

                x:
                    canvas.width+10,

                y:y,

                vx:-3.8,

                vy:0,

                r:3,
                    color:"blue"

            });

        }

    }

else if(cycle<360){

        if(frame%10===0){

            let spin=frame*0.12;

            for(let i=0;i<12;i++){

                let a=spin+i*Math.PI*2/12;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*2,
                    vy:Math.sin(a)*2,
                    ax:Math.cos(a)*0.03,
                    ay:Math.sin(a)*0.03,
                    r:4
                });

            }

        }

        if(frame%45===0){

            let gap=Math.floor(Math.random()*8);

            for(let i=0;i<8;i++){

                if(i===gap) continue;

                enemyBullets.push({

                    x:25+i*50,
                    y:620,

                    vx:0,
                    vy:-4.5,

                    r:7,
                    color:"brown"

                });

            }

        }

    }

    else{

        if(frame%30===0){

            let gap=Math.floor(Math.random()*8);

            for(let i=0;i<6;i++){

                if(i===gap || i===gap+1) continue;

                let x=40+i*64;

                for(let j=0;j<10;j++){

                    enemyBullets.push({

                        x:x,
                        y:-j*36,

                        vx:0,
                        vy:15,

                        r:6,
                    color:"purple"
                    });

                }

            }

        }

    }

}
else if(stage===13){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);
if(fakeMoon===true){
if(frame%10===0){

            let x=
                Math.random()*canvas.width;

            enemyBullets.push({

                x:x,
                y:608,

                vx:0,
                vy:-3.2,

                r:4

            });
}
}
    if(cycle<300){

        if(frame%5===0){

            let a=frame*0.075;

            enemyBullets.push({
                x:boss.x+Math.cos(a)*65,
                y:boss.y+Math.sin(a)*65,
                vx:Math.cos(a+Math.PI/2)*3,
                vy:Math.sin(a+Math.PI/2)*3,
                r:7
            });

            enemyBullets.push({
                x:boss.x+Math.cos(a+Math.PI)*65,
                y:boss.y+Math.sin(a+Math.PI)*65,
                vx:Math.cos(a-Math.PI/2)*3,
                vy:Math.sin(a-Math.PI/2)*3,
                r:7
            });

        }

    }

    else if(cycle<600){
if(cycle>=400){
fakeMoon=false;
}
if(frame%30===0){

    let speed=3;
    let chain=[];
    let startX=boss.x;
    let startY=boss.y;
    let targetX=player.x;
    let targetY=player.y;
    let a=Math.random()*Math.PI*2;
    let curveDir=Math.random()<0.5?-1:1;
    let curveSpeed=0.12;

    for(let i=0;i<10;i++){

        setTimeout(()=>{

            let dx=targetX-startX;
            let dy=targetY-startY;
            let distance=Math.hypot(dx,dy);
            let targetAngle=Math.atan2(dy,dx);
            let startAngle=a;
            let diff=Math.atan2(
                Math.sin(targetAngle-startAngle),
                Math.cos(targetAngle-startAngle)
            );

            let steps=Math.max(1,distance/speed);
            let curveSpeedFixed=diff/steps;

            enemyBullets.push({
                x:startX,
                y:startY,
                vx:Math.cos(a)*speed,
                vy:Math.sin(a)*speed,
                r:5,
                curves:true,
                curveSpeed:curveSpeedFixed,
                curveLife:180,
                curveDir:1,
                chainTarget:i===0?null:chain[i-1]
            });

            chain.push(enemyBullets[enemyBullets.length-1]);

        },i*100);

    }

}

    }

    else{
if(cycle<800){
fakeMoon=false;
}
if(cycle>=800){
fakeMoon=true;
}
        if(frame%10===0){

            let base=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

            for(let i=-0.5;i<=0.5;i++){

                let a=
                    base+
                    i*0.1;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:
                        Math.cos(a)*8,

                    vy:
                        Math.sin(a)*8,

                    r:5
                });

            }
        }

    if(skillTimer===0){
        if(frame%60===0){

            for(let i=0;i<2;i++){

                enemies.push({

                    x:
                        Math.random()*
                        canvas.width,

                    y:-20,

                    w:10,
                    h:10,

                    vx:0,
                    vy:0,

                    speed:3,

                    hp:10,

                    shootTimer:0

                });

            }

        }
}
        for(let e of enemies){

            if(e.shootTimer===undefined)
                e.shootTimer=0;

            e.shootTimer++;

            if(e.shootTimer%30===0){

                let angle=
                    Math.PI/2;

                enemyBullets.push({

                    x:e.x,
                    y:e.y,

                    vx:
                        Math.cos(angle)*2,

                    vy:
                        Math.sin(angle)*2,

                    r:5

                });

            }

        }

    }

}
else if(stage===14){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?720:boss.hp<=Math.floor(boss.maxHp*0.6)?480:240);

    if(cycle<240){

        if(frame%18===0){

            let spin=frame*0.05;

            for(let i=0;i<20;i++){

                let a=spin+i*Math.PI*2/20;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2.5,
                    vy:Math.sin(a)*2.5,

                    r:5

                });

            }

        }

    }

else if(cycle<480){

        if(frame%35===0){

            let gap=Math.floor(Math.random()*8);

            for(let i=0;i<8;i++){

                if(i===gap) continue;

                for(let j=0;j<12;j++){

                    enemyBullets.push({

                        x:25+i*50,
                        y:-j*30,

                        vx:0,
                        vy:10,

                        r:5

                    });

                }

            }

        }

    }

    else{

        if(frame%12===0){

            let a=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*4.5,
                    vy:Math.sin(a)*4.5,

                    r:5

                });

        }

        if(frame%50===0){

            let spin=frame*0.04;

            for(let i=0;i<5;i++){

                let a1=spin+i*Math.PI*2/5;
                let a2=spin+((i+2)%5)*Math.PI*2/5;

                for(let t=0;t<=1;t+=0.08){

                    enemyBullets.push({

                        x:boss.x+
                            (Math.cos(a1)*(1-t)+Math.cos(a2)*t)*70,

                        y:boss.y+
                            (Math.sin(a1)*(1-t)+Math.sin(a2)*t)*70,

                        vx:0,
                        vy:2.8,

                        r:5

                    });

                }

            }

        }

    }

}

else if(stage===15){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.2)?900:boss.hp<=Math.floor(boss.maxHp*0.4)?720:boss.hp<=Math.floor(boss.maxHp*0.6)?540:boss.hp<=Math.floor(boss.maxHp*0.8)?360:180);

    if(cycle<180){
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(200-boss.x)*0.05;
        boss.y+=(100-boss.y)*0.05;
}
        if(frame%30===0){

            let spin=frame*0.04;

            for(let i=0;i<5;i++){

                let a1=spin+i*Math.PI*2/5;
                let a2=spin+((i+2)%5)*Math.PI*2/5;

                for(let t=0;t<=1;t+=0.08){

                    enemyBullets.push({

                        x:boss.x+
                            (Math.cos(a1)*(1-t)+Math.cos(a2)*t)*70,

                        y:boss.y+
                            (Math.sin(a1)*(1-t)+Math.sin(a2)*t)*70,

                        vx:0,
                        vy:2.8,

                        r:5

                    });

                }

            }

        }

    }
else if(cycle<360){
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(200-boss.x)*0.05;
        boss.y+=(100-boss.y)*0.05;
}
        if(frame%40===0){

            let spin=frame*0.05;

            for(let i=0;i<5;i++){

                let a1=spin+i*Math.PI*2/5;
                let a2=spin+((i+2)%5)*Math.PI*2/5;

                for(let t=0;t<=1;t+=0.1){

                    enemyBullets.push({

                        x:boss.x+
                            (Math.cos(a1)*(1-t)+Math.cos(a2)*t)*65,

                        y:boss.y+
                            (Math.sin(a1)*(1-t)+Math.sin(a2)*t)*65,

                        vx:Math.cos(spin)*0.8,
                        vy:3.5,

                        r:5

                    });

                }

            }
}

    }

else if(cycle<540){
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(200-boss.x)*0.05;
        boss.y+=(100-boss.y)*0.05;
}
        if(frame%20===0){

            for(let i=0;i<10;i++){

                enemyBullets.push({

                    x:20+i*40,
                    y:-20,

                    vx:(Math.random()-0.5)*0.5,
                    vy:5,

                    r:5

                });

            }

        }

    }
else if(cycle<720){
        if(frame%12===0){

            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );

            for(let i=-2;i<=2;i++){

                let a=base+i*0.15;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,
                    r:5,
                    reflect:1
                });

            }

        }

    }

    else{
if(boss.y>=100 && skillTimer===0 && cycle>=720 && cycle<840){
        let targetX=
            canvas.width/2+
            Math.sin(frame*0.018)*120;

        let targetY=
            100+
            Math.sin(frame*0.011)*25;
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(targetX-boss.x)*0.03;
        boss.y+=(targetY-boss.y)*0.03;
}
if (frame % 1 === 0) {
    let base = -Math.PI / 2;
    let base2 = Math.PI / 2;

    for (let i = 0; i < 2; i++) {

        for (let offset of [-0.5, 0]) {
            let t = frame + offset;
            let a = base + t * 0.05 * (i === 0 ? 1 : -1);
            let diff = Math.atan2(Math.sin(a - base2), Math.cos(a - base2));

            while (Math.abs(diff) <= 5 * Math.PI / 180) {
                a += i === 0 ? 0.01 : -0.01;
                diff = Math.atan2(Math.sin(a - base2), Math.cos(a - base2));
            }

            let vx = Math.cos(a) * 5;
            let vy = Math.sin(a) * 5;

            let traveled = -offset; 

            enemyBullets.push({
                x: boss.x + vx * traveled,
                y: boss.y + vy * traveled,
                vx: vx,
                vy: vy,
                r: 5
            });
        }
    }
}
}
if(cycle>=840){
    if(frame%10===0){
        let base=Math.PI/2;

        for(let i=-1;i<=1;i++){
            let a=base+i*0.1;

            enemyBullets.push({
                x:boss.x,
                y:boss.y,
                vx:Math.cos(a)*6,
                vy:Math.sin(a)*6,
                r:5
            });
            enemyBullets.push({
                x:boss.x,
                y:boss.y,
                vx:Math.cos(a)*8,
                vy:Math.sin(a)*8,
                r:5
            });
        }
    }
}
}
}
else if(stage===15.5){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?360:180);

    if(cycle<180){

        if(frame%60===0){

            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );

            for(let i=-2;i<=2;i++){

                let a=base+i*0.12;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*5,
                    vy:Math.sin(a)*5,

                    r:6,
                    reflect:1

                });

            }

        }

    }
    else{

    for(let i=bullets.length-1;i>=0;i--){

        let b=bullets[i];

        if(
            Math.abs(b.x-boss.x)<50 &&
            Math.abs(b.y-boss.y)<50
        ){

            enemyBullets.push({

                x:b.x,
                y:b.y,

                vx:-b.vx,
                vy:-b.vy,

                r:5

            });

            bullets.splice(i,1);

        }

    }

}

}
else if(stage===16){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.1)?1380:boss.hp<=Math.floor(boss.maxHp*0.2)?1080:boss.hp<=Math.floor(boss.maxHp*0.3)?960:boss.hp<=Math.floor(boss.maxHp*0.4)?840:boss.hp<=Math.floor(boss.maxHp*0.5)?720:boss.hp<=Math.floor(boss.maxHp*0.6)?600:boss.hp<=Math.floor(boss.maxHp*0.7)?480:boss.hp<=Math.floor(boss.maxHp*0.8)?360:boss.hp<=Math.floor(boss.maxHp*0.9)?240:120);

if(cycle<120){
let speed = -2.5;
    if(frame%12===0){

        let base=Math.atan2(
            player.y-boss.y,
            player.x-boss.x
        );

        for(let i=-4;i<=4;i++){

            let a=base+i*0.10;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*speed,
                vy:Math.sin(a)*speed,

                ax:+Math.cos(a)*0.02,
                ay:+Math.sin(a)*0.02,

                r:5

            });

        }

    }

}

else if(cycle<240){

    if(frame%45===0){

        for(let i=0;i<12;i++){

            let a=i*Math.PI*2/12;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*3,
                vy:Math.sin(a)*3,

                rewrite:60,

                r:5

            });

        }

    }

for(let b of enemyBullets){
    if(
        b.x>=0 &&
        b.x<=canvas.width &&
        b.y<=canvas.height &&
        b.rewrite
    ){
        b.rewrite--;

        if(b.rewrite===0){
            let ang=Math.atan2(
                player.y-b.y,
                player.x-b.x
            );

            let sp=Math.hypot(b.vx,b.vy);

            b.vx=Math.cos(ang)*sp;
            b.vy=Math.sin(ang)*sp;
        }
    }
}

}

else if(cycle<360){

    if(frame%18===0){

        let gap=Math.floor(Math.random()*10);

        for(let i=0;i<10;i++){

            if(i===gap) continue;

            enemyBullets.push({

                x:20+i*40,
                y:-20,

                vx:0,
                vy:3.8,

                split:70,

                r:6

            });

        }

    }

    for(let i=enemyBullets.length-1;i>=0;i--){

        let b=enemyBullets[i];

        if(b.split){

            b.split--;

            if(b.split===0){

                enemyBullets.push({

                    x:b.x,
                    y:b.y,

                    vx:-2,
                    vy:2,

                    r:4

                });

                enemyBullets.push({

                    x:b.x,
                    y:b.y,

                    vx:2,
                    vy:2,

                    r:4

                });

            }

        }

    }

}

else if(cycle<480){

    if(frame%25===0){

        for(let i=0;i<18;i++){

            let a=i*Math.PI*2/18;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                angle:a,
                orbit:90,

                vx:0,
                vy:0,

                r:5

            });

        }

    }

}

else if(cycle<600){
let speed = -4;
let curveSpeed = -0.05;
    if(frame%18===0){

        let base=Math.atan2(
            player.y-boss.y,
            player.x-boss.x
        );

        for(let i=-3;i<=3;i++){

            let a=base+i*0.18;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*speed,
                vy:Math.sin(a)*speed,

                curve:(i<0?-1:1)*curveSpeed,

                r:5

            });

        }

    }

    for(let b of enemyBullets){

        if(b.curve){

            let ang=Math.atan2(b.vy,b.vx);

            let sp=Math.hypot(b.vx,b.vy);

            let na=ang+b.curve;

            b.vx=Math.cos(na)*sp;
            b.vy=Math.sin(na)*sp;

        }

    }

}

else if(cycle<720){

    if(frame%50===0){

        let gap=Math.floor(Math.random()*8);

        for(let i=0;i<8;i++){

            if(i===gap) continue;

            for(let j=0;j<10;j++){

                enemyBullets.push({

                    x:25+i*50,
                    y:-j*32,

                    vx:0,
                    vy:3.4,

                    stop:70,

                    r:6

                });

            }

        }

    }

    for(let b of enemyBullets){

        if(b.stop){

            b.stop--;

            if(b.stop>0){

                b.vx*=0.96;
                b.vy*=0.96;

            }else if(b.stop===0){

                let ang=Math.atan2(
                    player.y-b.y,
                    player.x-b.x
                );

                b.vx=Math.cos(ang)*5;
                b.vy=Math.sin(ang)*5;

            }

        }

    }

}

else if(cycle<840){

    if(frame%30===0){

        for(let i=0;i<20;i++){

            let a=i*Math.PI*2/20;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*2.5,
                vy:Math.sin(a)*2.5,

                swap:80,

                r:5

            });

        }

    }

    for(let b of enemyBullets){

        if(b.swap){

            b.swap--;

            if(b.swap===0){

                let t=b.vx;
                b.vx=b.vy;
                b.vy=-t;

            }

        }

    }

}

else if(cycle<960){

    if(frame%40===0){

        for(let i=0;i<14;i++){

            let a=i*Math.PI*2/14;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*1.5,
                vy:Math.sin(a)*1.5,

                grow:90,

                r:3

            });

        }

    }

    for(let b of enemyBullets){

        if(b.grow){

            b.grow--;

            b.r=Math.min(12,b.r+0.08);

            let sp=Math.hypot(b.vx,b.vy)+0.015;
            let ang=Math.atan2(b.vy,b.vx);

            b.vx=Math.cos(ang)*sp;
            b.vy=Math.sin(ang)*sp;

        }

    }

}

else if(cycle<1080){

    if(frame%25===0){

        for(let i=0;i<6;i++){

            let x=40+i*64;

            enemyBullets.push({
                x:x,
                y:-20,
                vx:0,
                vy:3.5,
                r:5
            });

            enemyBullets.push({
                x:x,
                y:canvas.height+20,
                vx:0,
                vy:-3.5,
                r:5
            });

        }

    }

}

    else{

    if(frame%60===0){

        const pts=[
            [0,0],
            [canvas.width,0],
            [0,canvas.height],
            [canvas.width,canvas.height]
        ];

        for(const p of pts){

            let ang=Math.atan2(
                player.y-p[1],
                player.x-p[0]
            );

            for(let i=-1;i<=1;i++){

                let a=ang+i*0.12;

                enemyBullets.push({

                    x:p[0],
                    y:p[1],

                    vx:Math.cos(a)*2,
                    vy:Math.sin(a)*2,

                    r:5,
reflect:1

                });

            }

        }

    }

    if(frame%50===0){

        let spin=frame*0.08;

        for(let i=0;i<28;i++){

            let a=spin+i*Math.PI*2/28;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*3,
                vy:Math.sin(a)*3,

                spiral:true,

                r:4

            });

        }

    }

    for(let b of enemyBullets){

        if(b.spiral){

            let ang=Math.atan2(b.vy,b.vx)+0.03;
            let sp=Math.hypot(b.vx,b.vy)+0.01;

            b.vx=Math.cos(ang)*sp;
            b.vy=Math.sin(ang)*sp;

        }

    }

}

}

else if(stage===17){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?600:300);

    if(cycle<300){
    boss.invulnerable=false;
        if(frame%20===0){

            let x=boss.x;
            let y=boss.y;

            let targetX=player.x;
            let targetY=player.y;

            let dx=targetX-x;
            let dy=targetY-y;

            let len=Math.hypot(dx,dy)||1;

            enemyBullets.push({

                x:x,
                y:y,

                vx:dx/len*2.5,
                vy:dy/len*2.5,

                r:6,

                wave:Math.random()*Math.PI*2,
                waveSpeed:0.1,
                wavePower:1.8
            });
        }

        for(let b of enemyBullets){

            if(b.wave!==undefined){

                b.wave+=b.waveSpeed;

                let speed=
                    Math.hypot(b.vx,b.vy)||1;

                let nx=-b.vy/speed;
                let ny=b.vx/speed;

                b.x+=
                    b.vx+
                    nx*Math.sin(b.wave)*b.wavePower;

                b.y+=
                    b.vy+
                    ny*Math.sin(b.wave)*b.wavePower;
            }
        }

    }

    else{
    boss.invulnerable=true;
        const total=20;

        if(typeof boss.spinDir==="undefined"){

            boss.spinDir=
                Math.random()<0.5
                ?1
                :-1;

            boss.spinAngle=0;

            boss.nextFlip=frame+6;

            boss.startCycle=cycle;
        }

        if(frame>=boss.nextFlip){

            if(Math.random()<0.1){

                boss.spinDir*=-1;

            }

            boss.nextFlip=frame+6;
        }

        let progress=
            (cycle-boss.startCycle)/
            (800-boss.startCycle);

        let currentMaxSpeed=
            Math.max(
                0,
                (1-progress)*0.35
            );

        boss.spinAngle+=
            currentMaxSpeed*
            boss.spinDir;


        if(frame%8===0){

            for(let i=0;i<total;i++){

                let a=
                    boss.spinAngle+
                    i*Math.PI*2/total;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2,
                    vy:Math.sin(a)*2,

                    r:3
                });
            }
        }

        if(frame%50===0){

            let cx=boss.x;
            let cy=boss.y;

            for(let i=0;i<6;i++){

                let a=
                    i*Math.PI*2/6;

                enemyBullets.push({

                    x:cx,
                    y:cy,

                    vx:Math.cos(a)*2.8,
                    vy:Math.sin(a)*2.8,

                    r:7

                });
            }
        }
if(frame%10===0){

            let x=
                Math.random()*canvas.width;

            enemyBullets.push({

                x:x,
                y:-8,

                vx:0,
                vy:3.2,

                r:4

            });

    let targetY=canvas.height;

    let a=
        Math.atan2(
            targetY-helpBoss.y,
            x-helpBoss.x
        );

    enemyBullets.push({

        x:helpBoss.x,
        y:helpBoss.y,

        vx:Math.cos(a)*2.5,
        vy:Math.sin(a)*2.5,

        r:5,

        teleport:true

    });

}

for(let b of enemyBullets){

    if(
        b.teleport &&
        b.y>=canvas.height
    ){

        b.y=0;

    }

}

    }

}

else if(stage===18){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){

        score=maxScore;

        if(frame%30===0){

            for(let i=0;i<16;i++){

                let a=i*Math.PI*2/16;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2.2,
                    vy:Math.sin(a)*2.2,

                    r:7

                });

            }

        }

    }

    else if(cycle<600){

        score=maxScore;

        if(frame%20===0){

            let cx=boss.x;
            let cy=boss.y;

            let baseAngle=
                Math.atan2(
                    player.y-cy,
                    player.x-cx
                );

            for(let i=-3;i<=3;i++){

                let a=
                    baseAngle+
                    i*0.1;

                enemyBullets.push({
                    x:cx,
                    y:cy,
                    vx:Math.cos(a)*4.5,
                    vy:Math.sin(a)*4.5,
                    r:6
                });

            }

}

    }

    else{

        score=0;

        if(frame%25===0){

            for(let i=0;i<12;i++){

                let a=
                    i*Math.PI*2/12+
                    frame*1.35;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2,
                    vy:Math.sin(a)*2,

                    r:5

                });

            }

        }

    }

}

else if(stage===19){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){

    if(frame%15===0){

        let spin=
            frame*0.07;

        for(let i=0;i<16;i++){

            let a=
                spin+
                i*Math.PI*2/16;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:
                    Math.cos(a)*2.5,

                vy:
                    Math.sin(a)*2.5,

                r:5

            });

        }

        for(let i=0;i<8;i++){

            let a=
                -spin+
                i*Math.PI*2/8+
                Math.PI/8;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:
                    Math.cos(a)*3.5,

                vy:
                    Math.sin(a)*3.5,

                r:4

            });

        }

    }

    }

    else if(cycle<600){

if(frame%20===0){

    let x=
        Math.random()*
        canvas.width;

    let y=
        Math.random()*
        (canvas.height-100);

    for(let i=0;i<16;i++){

        let a=
            i*Math.PI*2/16;

        enemyBullets.push({

            x:x,
            y:y,

            vx:
                Math.cos(a)*2.2,

            vy:
                Math.sin(a)*2.2,

            r:5

        });

    }

}

}

    else{

        if(frame%60===0){

            for(let i=0;i<2;i++){

                let x=
                    Math.random()<0.5
                    ?-15
                    :canvas.width+15;

                let y=
                    Math.random()*100;

enemies.push({

    x:
        Math.random()*
        canvas.width,

    y:-20,

    w:10,
    h:10,

    vx:0,
    vy:0,

    speed:4.5,

    hp:10,

    shootTimer:0

});

            }

        }

        for(let e of enemies){

            if(e.shootTimer===undefined)
                e.shootTimer=0;

            e.shootTimer++;

            if(e.shootTimer%30===0){

                let base=
                    Math.PI/2;

                for(let i=-1;i<=1;i++){

                    let a=
                        base+
                        i*0.25;

                    enemyBullets.push({

                        x:e.x,
                        y:e.y,

                        vx:
                            Math.cos(a)*2,

                        vy:
                            Math.sin(a)*2,

                        r:5

                    });

                }

            }

        }

    }

}

else if(stage===20){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

if(cycle<300){

if(frame%20===0){
    let base=Math.atan2(
        player.y-boss.y,
        player.x-boss.x
    );

    for(let i=-4;i<=4;i++){
        if(i===-1 || i===0 || i===1) continue;

        let a=base+i*0.13;
        let speed=3.2+Math.abs(i)*0.25;

        enemyBullets.push({
            x:boss.x,
            y:boss.y,
            vx:Math.cos(a)*speed,
            vy:Math.sin(a)*speed,
            r:7,
            color:"red"
        });
    }
}
        if(frame%10===0){

            let spin=frame*0.5;

            for(let i=0;i<16;i++){

                let a=spin+i*Math.PI*2/16;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*5,
                    vy:Math.sin(a)*5,

                    r:3

                });

            }

        }

    if(cycle%15===0){

        for(let i=0;i<5;i++){

            let x=canvas.width/2+(i-8)*30;

            enemyBullets.push({
                x:x,
                y:-10,
                vx:(player.x-x)*0.0025,
                vy:3,
                r:5
            });

        }

    }

}

    else if(cycle<600){

if(frame%100===0){

            for(let i=0;i<8;i++){

                let a=i*Math.PI*2/8;

    enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,

        r:10,

        orb:30

    });

}

}

if(frame%30===0){

    enemyBullets.push({

        x:Math.random()*canvas.width,

        y:-20,

        vx:0,
        vy:3,

        r:10,

        orbS:true

    });

}

    }

    else{

        if(frame%45===0){

            let cx=
                Math.random()*
                (canvas.width-100)+50;

            let cy=-20;

            for(let i=-2;i<=2;i++){

                enemyBullets.push({

                    x:cx+i*16,
                    y:cy+Math.abs(i)*7,

                    vx:i*0.35,
                    vy:3,

                    r:6

                });

            }

        }

        if(frame%12===0){

            let y=
                80+
                Math.random()*
                (canvas.height-160);

            for(let i=0;i<5;i++){

                enemyBullets.push({

                    x:
                        -15-i*25,

                    y:
                        y+i*8,

                    vx:4,

                    vy:
                        (player.y-y)*0.003,

                    r:6

                });

                enemyBullets.push({

                    x:
                        canvas.width+
                        15+
                        i*25,

                    y:
                        y-i*8,

                    vx:-4,

                    vy:
                        (player.y-y)*0.003,

                    r:6

                });

            }

        }

    if(boss.y>=100){
        if(frame%80===0){

            let gap=
                20+
                Math.random()*
                (canvas.width-100);

            for(let i=0;i<30;i++){

                let x=
                    i*(canvas.width/29);

                if(
                    x<gap-25 ||
                    x>gap+25
                ){

                    enemyBullets.push({

                        x:x,
                        y:-10,

                        vx:0,
                        vy:3,

                        r:5

                    });

                }

            }

        }

}

    }

}

else if(stage===21){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(200-boss.x)*0.05;
        boss.y+=(100-boss.y)*0.05;
}
    if(boss.y<=200){
        if(frame%12===0){

            let swap=
                Math.floor(frame/60)%2===0
                ?1:-1;

            for(let i=0;i<18;i++){

                let a=
                    i*Math.PI*2/18+
                    frame*0.035*swap;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2.2,
                    vy:Math.sin(a)*2.2,

                    r:5

                });

            }

        }
}
}

else if(cycle<600){
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(200-boss.x)*0.05;
        boss.y+=(100-boss.y)*0.05;
}
            let speed=
                2.7+
                ((cycle-300)/300)*3.5;

        if(frame%1===0){

        for(let i=0;i<4;i++){

            let dir=
                Math.floor(frame/40)%2===0
                ?1:-1;

            let a=
                frame*0.09*dir+
                i*Math.PI*2/4;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*speed,
                vy:Math.sin(a)*speed,

                r:5

            });

        }

    }

}

    else{

    if(boss.y>=100 && skillTimer===0 && cycle===605){

        let bx=boss.x;
        let by=boss.y;

        boss.x=player.x;
        boss.y=player.y;

        player.x=bx;
        player.y=by;

    }
    if(cycle>=606){
    if(frame%30===0){

        for(let i=0;i<20;i++){

            let a=i*Math.PI*2/20;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*5,
                vy:Math.sin(a)*5,

                swap:90,

                r:5

            });

        }

    }

    for(let b of enemyBullets){
                let t=b.vx;
        if(b.swap){

            b.swap--;

            if(b.swap===60){

                b.vx=b.vy;
                b.vy=-t;

            }else if(b.swap===30){

                b.vx=-b.vy;
                b.vy=t;

            }else if(b.swap===0){

                b.vx=b.vy;
                b.vy=-t;
}
}
}
}
}
}

else if(stage===22){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.2)?1500:boss.hp<=Math.floor(boss.maxHp*0.4)?1200:boss.hp<=Math.floor(boss.maxHp*0.6)?900:boss.hp<=Math.floor(boss.maxHp*0.8)?600:300);

    if(cycle<300){
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(200-boss.x)*0.05;
        boss.y+=(100-boss.y)*0.05;
}
through=false;
        if(frame%12===0){

            let spin=frame*0.025;

            for(let i=0;i<10;i++){

                let a=
                    -Math.PI/2+
                    spin+
                    i*Math.PI*2/10;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*1.3,
                    vy:Math.sin(a)*1.3,

                    r:5,
                    fast:true

                });

            }

        }

        if(frame%24===0){

            let spin=-frame*0.035;

            for(let i=0;i<10;i++){

                let a=
                    spin+
                    i*Math.PI*2/10+
                    Math.PI/10;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2,
                    vy:Math.sin(a)*2,

                    r:3,
                    fast:true

                });

            }

        }

        for(let b of enemyBullets){
if(b.fast){
            let speed=Math.hypot(b.vx,b.vy);

            if(speed<6){

                b.vx*=1.025;
                b.vy*=1.025;
            }
            }

        }

    }

    else if(cycle<600){
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(200-boss.x)*0.05;
        boss.y+=(100-boss.y)*0.05;
}
through=false;
        if(frame%20===0){

            let spin=frame*0.07;

            for(let i=0;i<64;i++){

                let a=spin+i*Math.PI*2/64;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2,
                    vy:Math.sin(a)*2,

                    ax:Math.cos(a)*0.06,
                    ay:Math.sin(a)*0.06,

                    r:4

                });

            }

        }

    }

    else if(cycle<900){
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(200-boss.x)*0.05;
        boss.y+=(100-boss.y)*0.05;
}
through=false;
        if(frame%15===0){

            for(let i=0;i<3;i++){

                let x=
                    Math.random()*canvas.width;

                enemyBullets.push({

                    x:x,
                    y:-10-i*12,

                    vx:(Math.random()-0.5)*1.2,
                    vy:4.5+Math.random()*1.5,

                    r:4

                });

            }

        }

        if(frame%10===0){

            for(let i=0;i<2;i++){

                enemyBullets.push({

                    x:
                        Math.random()*canvas.width,

                    y:
                        -10-i*15,

                    vx:
                        (Math.random()-0.5)*1.5,

                    vy:
                        4.5+
                        Math.random()*2,

                    r:3

                });

            }

        }

        if(frame%15===0){

            let y=
                80+
                Math.random()*
                (canvas.height-180);

            for(let i=0;i<3;i++){

                enemyBullets.push({

                    x:
                        canvas.width+
                        i*12,

                    y:y+i*8,

                    vx:-4.5,

                    vy:0.4,

                    r:3

                });

            }

        }

    }

    else if(cycle<1200){
let targetX=
    canvas.width/2+
    Math.sin(frame*0.018)*120;

let targetY=
    100+
    Math.sin(frame*0.011)*25;

if(boss.y>=100 && skillTimer===0){
    boss.x+=(targetX-boss.x)*0.03;
    boss.y+=(targetY-boss.y)*0.03;
}

through=true;

if(frame%20===0){
    let spin=frame*0.07*(targetX>boss.x?1:-1);

    for(let i=0;i<64;i++){
        let a=spin+i*Math.PI*2/60;

        enemyBullets.push({
            x:boss.x,
            y:boss.y,
            vx:Math.cos(a)*2,
            vy:Math.sin(a)*2,
            ax:Math.cos(a)*0.06,
            ay:Math.sin(a)*0.06,
            r:4,
            slowTimer:0
        });
    }
}

    }

    else{
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(200-boss.x)*0.05;
        boss.y+=(100-boss.y)*0.05;
}
through=false;
        if(frame%12===0){

            let spin=
                frame*0.025;

            for(let i=0;i<48;i++){

                let a=
                    spin+
                    i*Math.PI*2/48;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*4.5,
                    vy:Math.sin(a)*4.5,

                    r:4

                });

            }

        }

        // Vòng thứ hai lệch góc
        if(frame%24===0){

            let spin=
                -frame*0.035+
                Math.PI/48;

            for(let i=0;i<32;i++){

                let a=
                    spin+
                    i*Math.PI*2/32;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*3.2,
                    vy:Math.sin(a)*3.2,

                    r:3

                });

            }

        }

        // Đạn nhắm player ở final
        if(frame%12===0){

            let a=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

            for(let i=-1;i<=1;i++){

                let angle=
                    a+i*0.2;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(angle)*5.5,
                    vy:Math.sin(angle)*5.5,

                    r:3

                });

            }

        }

    }

}
else if(stage===22.5){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?600:300);

    if(cycle<300){
if(cycle<180){
        invert=false;
}
if(cycle>=180){
        invert=true;
}
        heal=false;

        if(frame%5===0){

            for(let i=0;i<6;i++){

                let a=
                    i*Math.PI*2/6+
                    frame*0.02;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*1.5,
                    vy:Math.sin(a)*1.5,

                    r:5,

                    concept:true,
                    timer:0

                });

            }

        }

for(let b of enemyBullets){

    if(b.concept){

        b.timer++;

        if(b.timer<45){

            b.vx*=1.025;
            b.vy*=1.025;

        }else{

            let speed=Math.hypot(b.vx,b.vy);

                b.vx*=0.985;
                b.vy*=0.985;

        if(b.timer>300){

                    let scale=0.5/speed;

                    b.vx*=scale;
                    b.vy*=scale;
        b.timer=0;
            }

        }

    }

}

    }

    else{

        invert=false;
        heal=true;
    if(skillTimer===0){
    if(frame%20===0){

        let count=8;

        for(let i=0;i<count;i++){

            let a=
                frame*0.035+
                i*Math.PI*2/count;

            let radius=35;

            enemies.push({

                x:
                    boss.x+
                    Math.cos(a)*radius,

                y:
                    boss.y+
                    Math.sin(a)*radius,

                w:12,
                h:12,

                hp:20,
                speed:1.8,

                vx:Math.cos(a)*1.5,
                vy:Math.sin(a)*1.5

            });

        }

    }

}
    if(frame%2===0){

        let a=
            frame*0.25;

        for(let side=-1;side<=1;side++){

            let angle=
                a+
                side*0.35;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(angle)*2.4,
                vy:Math.sin(angle)*2.4,

                r:5

            });

        }

    }

}

}
else if(stage===23){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.1)?3000:boss.hp<=Math.floor(boss.maxHp*0.2)?2700:boss.hp<=Math.floor(boss.maxHp*0.3)?2400:boss.hp<=Math.floor(boss.maxHp*0.4)?2100:boss.hp<=Math.floor(boss.maxHp*0.5)?1800:boss.hp<=Math.floor(boss.maxHp*0.6)?1500:boss.hp<=Math.floor(boss.maxHp*0.7)?1200:boss.hp<=Math.floor(boss.maxHp*0.8)?900:boss.hp<=Math.floor(boss.maxHp*0.9)?600:300);

if(cycle<300){
        if(frame%24===0){
            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );

            for(let i=0;i<7;i++){
                let a=base+(i-3)*0.22+Math.sin(frame*0.025)*0.18;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*2.2,
                    vy:Math.sin(a)*2.2,
                    r:6,
                alpha:1,
                alphaT:false
                });
            }
        }

        if(frame%80===0){
            for(let i=0;i<12;i++){
                let a=i*Math.PI*2/12+frame*0.008;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*1.5,
                    vy:Math.sin(a)*1.5,
                    r:5,
                alpha:1,
                alphaT:false
                });
            }
        }
}

// =================================================
// PATTERN 2 - DREAM WAVE
// =================================================
else if(cycle<600){

        const total=20;

        if(typeof boss.spinDir==="undefined"){

            boss.spinDir=
                Math.random()<0.5
                ?1
                :-1;

            boss.spinAngle=0;

            boss.nextFlip=frame+5;

            boss.startCycle=cycle;

        }


        if(frame>=boss.nextFlip){

            if(Math.random()<0.1){

                boss.spinDir*=-1;

            }

            boss.nextFlip=frame+5;

        }

        let progress=
            (cycle-boss.startCycle)/
            (800-boss.startCycle);

        let currentMaxSpeed=
            Math.max(
                0,
                (1-progress)*0.35
            );

        boss.spinAngle+=
            currentMaxSpeed*
            boss.spinDir;

        if(frame%4===0){

            for(let i=0;i<total;i++){

                let a=
                    boss.spinAngle+
                    i*Math.PI*2/total;

                let speed=2;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*speed,
                    vy:Math.sin(a)*speed,

                    r:3

                });

            }

        }

}

// =================================================
// PATTERN 3 - DREAM FLOWERS
// =================================================
else if(cycle<900){
    if(frame%50===0){
        let base=
            Math.random()*Math.PI*2;
        for(let i=0;i<8;i++){
            let a=
                base+
                i*Math.PI*2/8;
            enemyBullets.push({
                x:boss.x,
                y:boss.y,
                vx:Math.cos(a)*0.85,
                vy:Math.sin(a)*0.85,
                r:20,
                alpha:1,
growth:true,
                alphaT:false
            });
        }
    }
}

else if(cycle<1200){
    if(frame%16===0){
        let x=Math.random()*canvas.width;
        enemyBullets.push({
            x:x,
            y:-25,
            vx:0,
            vy:3,
            r:16,
            alpha:1,
            alphaT:true,
            dreamWave:Math.random()*Math.PI*2
        });
    }
    for(let b of enemyBullets){
        if(b.dreamWave!==undefined){
            b.dreamWave+=0.055;
            b.x+=Math.sin(b.dreamWave)*1.15;
        }
}
}

// =================================================
// PATTERN 5 - FLOATING NIGHTMARE
// =================================================
else if(cycle<1500){
    let pulse =
    4 +
    Math.sin(frame * 0.18) * 4;

    if(frame % 1 === 0){
        let rot = frame * 1.35;

        for(let i=0;i<8;i++){
            let a =
            rot +
            i * Math.PI/2;

            enemyBullets.push({
                x:boss.x,
                y:boss.y,
                vx:Math.cos(a)*3,
                vy:Math.sin(a)*3,
                r:6,
                alpha:1,
                alphaT:false,
                bloodWave:true
            });
        }
    }

    for(let b of enemyBullets){
        if(b.bloodWave){

            let a =
            Math.atan2(b.vy,b.vx);

            let speed =
            Math.sqrt(b.vx*b.vx + b.vy*b.vy);

            let targetSpeed = pulse;

            if(speed > targetSpeed){
                speed -= 0.2;
                if(speed < targetSpeed) speed = targetSpeed;
            }else{
                speed += 0.15;
                if(speed > targetSpeed) speed = targetSpeed;
            }

            b.vx =
            Math.cos(a) * speed;

            b.vy =
            Math.sin(a) * speed;
        }
    }
}

else if(cycle<1800){
    let local=
        cycle%150;

    if(local<30){

        if(frame%1===0){

            let a=
                frame*0.18;

            let radius=100;

            let x=
                player.x+
                Math.cos(a)*radius;

            let y=
                player.y+
                Math.sin(a)*radius;

            enemyBullets.push({

                x:x,
                y:y,

                vx:
                    Math.cos(a)*1,

                vy:
                    Math.sin(a)*1,

                ax:
                    -Math.cos(a)*0.01,

                ay:
                    -Math.sin(a)*0.01,

                r:6,

                color:"magenta"

            });

        }

    }
}

else if(cycle<2100){
    if(frame%25===0){
        for(let i=0;i<10;i++){
            let a=
                frame*0.018+
                i*Math.PI*2/10;
            enemyBullets.push({
                x:
                    boss.x+
                    Math.cos(a)*25,
                y:
                    boss.y+
                    Math.sin(a)*25,
                vx:Math.cos(a)*1.25,
                vy:Math.sin(a)*1.25,
                r:17,
                alpha:1,
                alphaT:false,
                orbitAngle:a
            });
        }
    }
}
else if(cycle<2400){
        if(frame%30===0){
            let side=Math.floor(frame/30)%2===0?-1:1;
            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );

            for(let i=-3;i<=3;i++){
                let a=base+i*0.19+Math.sin(frame*0.018)*0.35*side;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*2.8,
                    vy:Math.sin(a)*2.8,
                    r:6,
                alpha:1,
                alphaT:false
                });
            }
        }

        if(frame%100===0){
            let direction=Math.floor(frame/100)%2===0?1:-1;

            for(let i=0;i<9;i++){
                let a=i*Math.PI*2/9+frame*0.012*direction;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*1.8,
                    vy:Math.sin(a)*1.8,
                    r:5,
                alpha:1,
                alphaT:false
                });
            }
        }
    }
else if(cycle<2700){
    if(frame%40===0){
        for(let i=0;i<12;i++){
            let a=
                i*Math.PI*2/12+
                frame*0.01;
            let dist=190;
            enemyBullets.push({
                x:
                    boss.x+
                    Math.cos(a)*dist,
                y:
                    boss.y+
                    Math.sin(a)*dist,
                vx:
                    -Math.cos(a)*0.45,
                vy:
                    -Math.sin(a)*0.45,
                r:22,
                alpha:1,
                alphaT:false
            });
        }
    }
    }

// =================================================
// PATTERN 10 - DREAM WORLD
// =================================================
else{
    if(frame%12===0){
        let x=
            Math.random()*canvas.width;
        enemyBullets.push({
            x:x,
            y:-30,
            vx:
                Math.sin(frame*0.02)*0.7,
            vy:1.5,
            r:18,
            alpha:1,
            alphaT:false,
            dreamWave:Math.random()*Math.PI*2
        });
    }
    for(let b of enemyBullets){
        if(b.dreamWave!==undefined){
            b.dreamWave+=0.025;
            b.x+=Math.sin(b.dreamWave)*0.7;
        }
    }

    if(frame%12===0){
        let a=
            frame*0.035;
        enemyBullets.push({
            x:
                boss.x+
                Math.cos(a)*80,
            y:
                boss.y+
                Math.sin(a)*80,
            vx:
                Math.cos(a+Math.PI/2)*0.75,
            vy:
                Math.sin(a+Math.PI/2)*0.75,
            r:10,
            alpha:1,
            alphaT:false
        });
    }
}

}

else if(stage===24){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?360:180);

    if(cycle<180){

        if(frame%35===0){

            let base=Math.PI/2;

            for(let i=-1;i<=1;i++){

                let a=
                    base+
                    i*0.25;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:
                        Math.cos(a)*2.2,

                    vy:
                        Math.sin(a)*2.2,

                    r:5,
                    alpha:0.2,
                    alphaT:false

                });

            }
        }

    }

    else{

        if(frame%30===0){

            let spin=
                frame*0.08;

            for(let i=0;i<12;i++){

                let a=
                    spin+
                    i*Math.PI*2/12;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:
                        Math.cos(a)*2.5,

                    vy:
                        Math.sin(a)*2.5,

                    r:5,
                    alpha:1,
                    alphaT:true

                });

            }

        }

    }

}

else if(stage===25){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?540:boss.hp<=Math.floor(boss.maxHp*0.6)?360:180);

    if(cycle<180){

        if(frame%45===0){

            let dx=
                player.x-boss.x;

            let dy=
                player.y-boss.y;

            let len=
                Math.hypot(dx,dy)||1;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:dx/len*5.5,
                vy:dy/len*5.5,

                r:14

            });

            for(let i=-2;i<=2;i++){
        if(i===0) continue;
                let angle=
                    Math.atan2(dy,dx)+
                    i*0.22;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(angle)*5.5,
                    vy:Math.sin(angle)*5.5,

                    r:7

                });

            }

        }

    }

else if(cycle<360){

        if(frame%40===0){

            for(let i=0;i<12;i++){

                let a=
                    i*Math.PI*2/12;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2.8,
                    vy:Math.sin(a)*2.8,

                    r:9

                });

            }

        }

        if(frame%70===0){

            let dx=
                player.x-boss.x;

            let dy=
                player.y-boss.y;

            let len=
                Math.hypot(dx,dy)||1;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:dx/len*6,
                vy:dy/len*6,

                r:15

            });

        }

    }

    else{

        if(frame%18===0){

            let types=3;

            for(let i=0;i<types;i++){

                let x=
                    boss.x+
                    (i-1)*28;

                let dx=
                    player.x-x;

                let dy=
                    player.y-boss.y;

                let len=
                    Math.hypot(dx,dy)||1;

                let speed=
                    3.5+
                    i*0.4;

                enemyBullets.push({

                    x:x,
                    y:boss.y,

                    vx:dx/len*speed,
                    vy:dy/len*speed,

                    r:10

                });

            }

        }

    }

}

else if(stage===26){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?540:boss.hp<=Math.floor(boss.maxHp*0.6)?360:180);

    if(cycle<180){

        if(frame%50===0){

            let startY=canvas.height+50;

            for(let i=0;i<30;i++){

                enemyBullets.push({

                    x:i*15,
                    y:startY-i*15,
                    vx:3.5,
                    vy:-3.5,
                    r:6

                });

            }

        }

    }


    // =================================================
    // PATTERN 2
    // =================================================

else if(cycle<360){

        if(frame%30===0){

            for(let i=0;i<8;i++){

                enemyBullets.push({

                    x:40+i*45,
                    y:-20,

                    vx:(player.x-(40+i*45))*0.01,
                    vy:3.5,

                    r:6

                });

            }

        }

    }

    else{

    if(frame%20===0){

        let speed=
            1.5+
            ((cycle-360)/180)*3.5;

        for(let i=0;i<20;i++){

            let a=
                i*Math.PI*2/20+
                frame*0.025;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*speed,
                vy:Math.sin(a)*speed,

                r:4

            });

        }

    }

}

}

else if(stage===27){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){

        let cx=boss.x;
        let cy=boss.y;

        if(frame%25===0){

            let baseAngle=
                Math.atan2(
                    player.y-cy,
                    player.x-cx
                );

            for(let i=-2;i<=2;i++){

                let a=
                    baseAngle+
                    i*0.1;

                enemyBullets.push({
                    x:cx,
                    y:cy,
                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,
                    r:6
                });

            }

            for(let i=0;i<4;i++){

                let x=50+i*100;

                enemyBullets.push({
                    x:x,
                    y:-20,
                    vx:0,
                    vy:3.5,
                    r:5
                });

                enemyBullets.push({
                    x:x,
                    y:canvas.height,
                    vx:0,
                    vy:-3.5,
                    r:5
                });

                enemyBullets.push({
                    x:-20,
                    y:x,
                    vx:3.5,
                    vy:0,
                    r:5
                });

                enemyBullets.push({
                    x:canvas.width,
                    y:x,
                    vx:-3.5,
                    vy:0,
                    r:5
                });

            }

        }

    }

    else if(cycle<600){

        if(frame%45===0){

            let cx=boss.x;
            let cy=boss.y;

            for(let i=0;i<10;i++){

                let a=i*Math.PI*2/10;

                enemyBullets.push({
                    x:cx,
                    y:cy,
                    vx:Math.cos(a)*2.2,
                    vy:Math.sin(a)*2.2,
                    r:5
                });

            }

        }

        if(frame%25===0){

            let a=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,
                    r:6
                });

            }

        if(frame%30===0){

            let base=
                Math.random()*Math.PI*2;

            for(let i=0;i<8;i++){

                let a=
                    base+
                    i*Math.PI*2/8;

                let radius=150;

                enemyBullets.push({

                    x:
                        player.x+
                        Math.cos(a)*radius,

                    y:
                        player.y+
                        Math.sin(a)*radius,

                    vx:
                        -Math.sin(a)*1.8,

                    vy:
                        Math.cos(a)*1.8,

                    r:6,

                follow:300

                });

            }

        }

        for(let b of enemyBullets){

            if(b.follow>0){

                let angle=
                    Math.atan2(
                        player.y-b.y,
                        player.x-b.x
                    );

                b.vx+=
                    Math.cos(angle)*0.025;

                b.vy+=
                    Math.sin(angle)*0.025;

                let speed=
                    Math.hypot(
                        b.vx,
                        b.vy
                    );

                if(speed>2.8){

                    b.vx=
                        b.vx/speed*2.8;

                    b.vy=
                        b.vy/speed*2.8;

                }

            }

        }

    }

    else{

        let cx=boss.x;
        let cy=boss.y;

        if(frame%25===0){

            let baseAngle=
                Math.atan2(
                    player.y-cy,
                    player.x-cx
                );

            for(let i=-2;i<=2;i++){

                let a=
                    baseAngle+
                    i*0.1;

                enemyBullets.push({
                    x:cx,
                    y:cy,
                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,
                    r:6
                });

            }

            for(let i=0;i<6;i++){

                let x=40+i*64;

                enemyBullets.push({
                    x:x,
                    y:-20,
                    vx:0,
                    vy:3.5,
                    r:5
                });

                enemyBullets.push({
                    x:x,
                    y:canvas.height+20,
                    vx:0,
                    vy:-3.5,
                    r:5
                });

            }

        }

    }

}

else if(stage===28){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(200-boss.x)*0.05;
        boss.y+=(100-boss.y)*0.05;
}
        player.alpha=1;
        boss.alpha=1;

        if(frame%15===0){

            let a=frame*0.08;

            for(let i=0;i<20;i++){

                let angle=
                    a+
                    i*Math.PI/20;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(angle)*3,
                    vy:Math.sin(angle)*3,

                    r:6,
                    alpha:1,
                    alphaT:false

                });

            }

        }

    }

    else if(cycle<600){
        let targetX=
            canvas.width/2+
            Math.sin(frame*0.018)*120;

        let targetY=
            100+
            Math.sin(frame*0.011)*25;
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(targetX-boss.x)*0.03;
        boss.y+=(targetY-boss.y)*0.03;
}
        player.alpha=0.25;
        boss.alpha=0;

        if(frame%18===0){

            let gap=Math.floor(Math.random()*10);

            for(let i=0;i<10;i++){

                if(i===gap) continue;

                for(let j=0;j<24;j++){

                    enemyBullets.push({

                        x:i*40+20,
                        y:-j*22,

                        vx:0,
                        vy:6,

                        r:5,
                    alpha:1,
                    alphaT:false
                    });

                }

            }

        }

    }

    else{
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(200-boss.x)*0.05;
        boss.y+=(100-boss.y)*0.05;
}
        player.alpha=1;
        boss.alpha=1;

        if(frame%15===0){

            let spin=frame*0.15;

            for(let i=0;i<16;i++){

                let a=
                    spin+
                    i*Math.PI*2/16;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2.5,
                    vy:Math.sin(a)*2.5,

                    r:6,
                    alpha:1,
                    alphaT:true

                });

            }

        }

    }

}

else if(stage===29){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.2)?1500:boss.hp<=Math.floor(boss.maxHp*0.4)?1200:boss.hp<=Math.floor(boss.maxHp*0.6)?900:boss.hp<=Math.floor(boss.maxHp*0.8)?600:300);

    if(cycle<300){

        if(frame%20===0){

            let cx=
                50+
                Math.random()*(canvas.width-100);

            let cy=-20;

            for(let j=0;j<6;j++){

                enemyBullets.push({

                    x:cx,
                    y:cy-j*14,

                    vx:0,
                    vy:2.5,

                    r:7

                });

            }

            for(let side=-1;side<=1;side+=2){

                for(let j=1;j<=5;j++){

                    let angle=
                        side*(0.35+j*0.08);

                    enemyBullets.push({

                        x:cx,
                        y:cy-j*12,

                        vx:Math.cos(angle)*2.2,
                        vy:Math.sin(angle)*2.2,

                        r:6

                    });

                }

            }

        }

        if(frame%25===0){

            let a=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,
                    r:6
                });

            }

    }
    else if(cycle<600){
    if(frame%18===0){

        let spin=frame*0.09;

        for(let i=0;i<16;i++){

            let a=spin+i*Math.PI*2/16;
            let speed=i%2===0?2:3.5;

            enemyBullets.push({

                x:boss.x+Math.cos(a)*35,
                y:boss.y+Math.sin(a)*35,

                vx:Math.cos(a)*speed,
                vy:Math.sin(a)*speed,

                r:i%2===0?12:7,

                mysteriousStorm:true,
                stormAngle:a,
                stormTurn:i%2===0?0.025:-0.025

            });

        }

    }

    for(let b of enemyBullets){

        if(b.mysteriousStorm){

            b.stormAngle+=b.stormTurn;

            let speed=Math.hypot(b.vx,b.vy);

            b.vx=Math.cos(b.stormAngle)*speed;
            b.vy=Math.sin(b.stormAngle)*speed;

        }

    }

}

    else if(cycle<900){

        if(frame%10===0){

            for(let ring=0;ring<2;ring++){

                for(let i=0;i<8;i++){

                    let a=
                        i*Math.PI*2/8+
                        frame*0.05*
                        (ring===0?1:-1);

                    let speed=
                        ring===0?2:3;

                    enemyBullets.push({

                        x:boss.x,
                        y:boss.y,

                        vx:Math.cos(a)*speed,
                        vy:Math.sin(a)*speed,

                        r:ring===0?4:6

                    });

                }

            }

        }

    }

    else if(cycle<1200){

        if(frame%20===0){

            let spin=
                frame*0.045;

            for(let i=0;i<24;i++){

                let a=
                    spin+
                    i*Math.PI*2/24;

                let speed=
                    2.2+
                    (i%3)*0.45;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:
                        Math.cos(a)*speed,

                    vy:
                        Math.sin(a)*speed,

                    r:6

                });

            }

            for(let i=0;i<8;i++){

                let a=
                    frame*0.025+
                    i*Math.PI*2/8;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*5,
                    vy:Math.sin(a)*5,

                    r:5

                });

            }

        }

        if(frame%90===0){

            let base=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

            for(let i=-4;i<=4;i++){

                let a=
                    base+
                    i*0.13;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*4,
                    vy:Math.sin(a)*4,

                    r:7

                });

            }

        }

    }

    else{

       if(frame%15===0){

            let spin=
                frame*0.07;

            for(let i=0;i<20;i++){

                let a=
                    spin+
                    i*Math.PI*2/20;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:
                        Math.cos(a)*2.5,

                    vy:
                        Math.sin(a)*2.5,

                    r:5

                });

            }

            for(let i=0;i<10;i++){

                let a=
                    -spin+
                    i*Math.PI*2/10+
                    Math.PI/10;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:
                        Math.cos(a)*3.5,

                    vy:
                        Math.sin(a)*3.5,

                    r:4

                });

            }

        let a=
            Math.atan2(
                player.y-helpBoss.y,
                player.x-helpBoss.x
            );

            enemyBullets.push({

                x:helpBoss.x,
                y:helpBoss.y,

                vx:Math.cos(a)*4,
                vy:Math.sin(a)*4,

                r:7

            });

        }

}

}

else if(stage===29.5){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?600:300);

if(cycle<300){
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(200-boss.x)*0.05;
        boss.y+=(100-boss.y)*0.05;
}
    if(frame%30===0){

        let spin=frame*0.08;

        for(let i=0;i<8;i++){

            let a=spin+i*Math.PI*2/8;

            enemyBullets.push({
                x:boss.x+Math.cos(a)*45,
                y:boss.y+Math.sin(a)*45,
                vx:Math.cos(a+Math.PI/2)*1.5,
                vy:Math.sin(a+Math.PI/2)*1.5,

                r:10,

                mysteriousOrb:true,
                orbAngle:a,
                orbRadius:45,
                orbSpeed:0.035

            });

        }

    }

    for(let b of enemyBullets){

        if(b.mysteriousOrb){

            b.orbAngle+=b.orbSpeed;

            b.x+=b.vx;
            b.y+=b.vy;

        }

    }

}

else{
        let targetX=
            canvas.width/2+
            Math.sin(frame*0.018)*120;

        let targetY=
            100+
            Math.sin(frame*0.011)*25;
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(targetX-boss.x)*0.03;
        boss.y+=(targetY-boss.y)*0.03;
}
    if(frame%50===0){

        for(let i=0;i<14;i++){

            let a=i*Math.PI*2/14;

            enemyBullets.push({
                x:boss.x+Math.cos(a)*45,
                y:boss.y+Math.sin(a)*45,
                vx:Math.cos(a)*3,
                vy:Math.sin(a)*3,
                r:10,
                timer:60,
                isMysterious:true
            });

                }

            }

}

}

else if(stage===30){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.1)?3000:boss.hp<=Math.floor(boss.maxHp*0.2)?2700:boss.hp<=Math.floor(boss.maxHp*0.3)?2400:boss.hp<=Math.floor(boss.maxHp*0.4)?2100:boss.hp<=Math.floor(boss.maxHp*0.5)?1800:boss.hp<=Math.floor(boss.maxHp*0.6)?1500:boss.hp<=Math.floor(boss.maxHp*0.7)?1200:boss.hp<=Math.floor(boss.maxHp*0.8)?900:boss.hp<=Math.floor(boss.maxHp*0.9)?600:300);

    if(cycle<300){

        if(frame%20===0){

            let cx=
                50+
                Math.random()*(canvas.width-100);

            let cy=-20;

            for(let j=0;j<6;j++){

                enemyBullets.push({

                    x:cx,
                    y:cy-j*14,

                    vx:0,
                    vy:2.5,

                    r:7

                });

            }

            for(let side=-1;side<=1;side+=2){

                for(let j=1;j<=5;j++){

                    let angle=
                        side*(0.35+j*0.08);

                    enemyBullets.push({

                        x:cx,
                        y:cy-j*12,

                        vx:Math.cos(angle)*2.2,
                        vy:Math.sin(angle)*2.2,

                        r:6

                    });

                }

            }

        }

        if(frame%25===0){

            let a=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,
                    r:6
                });

            }

    }

    else if(cycle<600){

        if(frame%40===0){

            let x=Math.random()*canvas.width;

            for(let i=0;i<7;i++){

                enemyBullets.push({
                    x:x+(i-3)*13,
                    y:boss.y,
                    vx:(i-3)*0.35,
                    vy:3,
                    r:15
                });

            }

        }

}
    else if(cycle<900){

        if(frame%10===0){

            let cx=-50;

            let cy=0+Math.random()*600;

            for(let side=-1;side<=1;side+=2){

                for(let j=1;j<=3;j++){

                    let angle=
                        side*(0.35+j*0.08);

                    enemyBullets.push({

                        x:cx,
                        y:cy-j*12,

                        vx:Math.cos(angle)*2.2,
                        vy:Math.sin(angle)*2.2,

                        r:6

                    });

                }

            }

        }

}
    else if(cycle<1200){

        if(frame%10===0){

            let x=
                40+
                Math.random()*
                (canvas.width-80);

            for(let j=0;j<5;j++){

                enemyBullets.push({

                    x:x,
                    y:-20-j*15,

                    vx:0,
                    vy:2.8,

                    r:8,
                    color:"brown"

                });

            }

            for(let side=-1;side<=1;side+=2){

                for(let j=0;j<4;j++){

                    enemyBullets.push({

                        x:x,
                        y:-40-j*18,

                        vx:side*(1.2+j*0.2),
                        vy:2.5,

                        r:6,
                    color:"green"

                    });

                }

            }

        }

        if(frame%20===0){

            let a=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*6,
                    vy:Math.sin(a)*6,
                    r:7
                });

            }

}

    else if(cycle<1500){

        if(frame%10===0){

            let baseAngle=
                frame*0.04;

            for(let i=0;i<12;i++){

                let angle=
                    baseAngle+
                    i*Math.PI*2/12;

                enemyBullets.push({

                    x:
                        boss.x+
                        Math.cos(angle)*30,

                    y:
                        boss.y+
                        Math.sin(angle)*30,

                    vx:
                        Math.cos(angle)*2,

                    vy:
                        Math.sin(angle)*2,

                    r:4,

                    eternityOrbit:true,

                    orbitAngle:angle,

                    orbitRadius:30,

                    orbitSpeed:
                        0.025+
                        (i%3)*0.01

                });

            }

        }


        for(let b of enemyBullets){

            if(b.eternityOrbit){

                b.orbitRadius+=0.8;

                b.orbitAngle+=b.orbitSpeed;

                if(b.orbitRadius>180){

                    b.orbitRadius=30;

                }

                b.x=
                    boss.x+
                    Math.cos(b.orbitAngle)*
                    b.orbitRadius;

                b.y=
                    boss.y+
                    Math.sin(b.orbitAngle)*
                    b.orbitRadius;

            }

        }

}

    else if(cycle<1800){

       if(frame%15===0){

        let a=
            Math.atan2(
                player.y-helpBoss.y,
                player.x-helpBoss.x
            );

            enemyBullets.push({

                x:helpBoss.x,
                y:helpBoss.y,

                vx:Math.cos(a)*4,
                vy:Math.sin(a)*4,

                r:7

            });

        }

}

    else if(cycle<2100){

        if(frame%1===0){

            for(let i=0;i<2;i++){

                let angle=
                    Math.random()*
                    Math.PI*2;

                let speed=
                    4.2+
                    Math.random()*2.8;

                let size=
                    3+
                    Math.random()*6;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:
                        Math.cos(angle)*speed,

                    vy:
                        Math.sin(angle)*speed,

                    r:size

                });

            }

        }

    }

    else if(cycle<2400){

if(frame%10===0){

    let spin=frame*0.9;

    for(let i=0;i<20;i++){

        let a=
            spin+
            i*Math.PI*2/20;

        enemyBullets.push({

            x:boss.x,
            y:boss.y,

            vx:Math.cos(a)*6,
            vy:Math.sin(a)*6,

            r:10

        });

    }

}

    }

    else if(cycle<2700){

        if(frame%65===0){

            for(let i=0;i<4;i++){

                let x=Math.random()*canvas.width;

                enemyBullets.push({
                    x:x,
                    y:-20,
                    vx:0,
                    vy:5,
                    r:23
                });

                enemyBullets.push({
                    x:x-35,
                    y:-20,
                    vx:-0.5,
                    vy:4,
                    r:5
                });

                enemyBullets.push({
                    x:x+35,
                    y:-20,
                    vx:0.5,
                    vy:4,
                    r:5
                });

            }

        }

}

    else{

        if(frame%10===0){

            for(let ring=0;ring<2;ring++){

                for(let i=0;i<8;i++){

                    let a=
                        i*Math.PI*2/8+
                        frame*0.05*
                        (ring===0?1:-1);

                    let speed=
                        ring===0?2:3;

                    enemyBullets.push({

                        x:ring===0?helpBoss.x:boss.x,
                        y:ring===0?helpBoss.y:boss.y,

                        vx:Math.cos(a)*speed,
                        vy:Math.sin(a)*speed,

                        r:ring===0?4:6

                    });

                }

            }

        }

       if(frame%15===0){

        let a=
            Math.atan2(
                player.y-helpBoss.y,
                player.x-helpBoss.x
            );

            enemyBullets.push({

                x:helpBoss.x,
                y:helpBoss.y,

                vx:Math.cos(a)*4,
                vy:Math.sin(a)*4,

                r:7

            });

        }

}

}

else if(stage===31){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?600:300);

    if(cycle<300){

        if(frame%30===0){

            let a=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*3.5,
                vy:Math.sin(a)*3.5,

                r:7

            });

        }

    }

    else{

    if(frame%45===0){

        for(let i=-2;i<=2;i++){

            let randomOffset=(Math.random()-0.5)*0.5;

            let a=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                ) + randomOffset;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*4,
                vy:Math.sin(a)*4,

                r:7

            });

        }

    }

}

}

else if(stage===32){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        if(frame%30===0){
            for(let i=0;i<12;i++){

                let a=
                    i*Math.PI*2/12;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2.5,
                    vy:Math.sin(a)*2.5,

                    r:5

                });

            }

        }

    }

    else if(cycle<600){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        if(frame%30===0){
            let base=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

            for(let i=-2;i<=2;i++){

                let a=
                    base+
                    i*0.14;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*3.5,
                    vy:Math.sin(a)*3.5,

                    r:6

                });

            }

        }

}

    else{

    if(boss.y>=100 && skillTimer===0){

        let t=(cycle-300)%30;

        let positions=[

            {x:50,  y:100},
            {x:350, y:100}

        ];

        let index=
            Math.floor((cycle-300)/30)
            %positions.length;

        let pos=positions[index];

        if(t===0){

            boss.x=pos.x;
            boss.y=pos.y;


            for(let i=0;i<48;i++){

                let a=
                    i*Math.PI*2/48+frame*2;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2.5,
                    vy:Math.sin(a)*2.5,

                    r:5

                });

            }

        }

    }

    }

}
else if(stage===33){
let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

if(cycle<300){
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(200-boss.x)*0.05;
        boss.y+=(100-boss.y)*0.05;
    }
through=false;
boss.alpha=1;
        if(frame%35===0){

            let base=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

            for(let i=-2;i<=2;i++){

                let a=base+i*0.2;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2.8,
                    vy:Math.sin(a)*2.8,

                    r:6

                });

            }

        }
}
    else if(cycle<600){
    if(boss.y>=100 && skillTimer===0){
        boss.x+=(200-boss.x)*0.05;
        boss.y+=(100-boss.y)*0.05;
}
through=false;
boss.alpha=1;
    if(frame%80===0){
        for(let j=0;j<3;j++){
            setTimeout(()=>{
                let count=j===1?48:38;

                for(let i=0;i<count;i++){
                    let a=i*Math.PI*2/count;
                    enemyBullets.push({
                        x:boss.x,
                        y:boss.y,
                        vx:Math.cos(a)*4,
                        vy:Math.sin(a)*4,
                        r:6
                    });
                }
            },j*200);
        }
    }
    }
    else{
    if(boss.y>=100 && skillTimer===0){
    if(boss.dir===undefined) boss.dir=1;

    boss.x+=2*boss.dir;

    if(boss.x>canvas.width+80){
        boss.dir=-1;
    }else if(boss.x<-80){
        boss.dir=1;
    }
}
through=true;
boss.alpha=0.25;
        if(frame%30===0){
            for(let i=0;i<48;i++){

                let a=i*Math.PI*2/48;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2.5,
                    vy:Math.sin(a)*2.5,

                    r:5

                });

            }
    }
}

}
else if(stage===34){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?510:300);

if(cycle<300){

    let count=
        cycle<100?
        1:
        cycle<200?
        2:
        3;
    if(skillTimer===0){
    if(dualBoss.x<canvas.width+100){
        dualBoss.x+=4;
    }

    boss.x+=(200-boss.x)*0.025;
    boss.y+=(100-boss.y)*0.025;

    if(Math.abs(boss.x-200)<1){
        boss.x=200;
    }

    if(Math.abs(boss.y-100)<1){
        boss.y=100;
    }
}
    if(frame%80===0){

        let spin=frame*0.08;

        for(let i=0;i<20;i++){

            let a=
                spin+
                i*Math.PI*2/20;

            for(let j=0;j<count;j++){

                let speed=
                    2+
                    j;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*speed,
                    vy:Math.sin(a)*speed,

                    r:5,

                    sanoraJerk:true,
                    jerkDelay:60,
                    jerkTimer:0

                });

            }

        }

    }

    for(let b of enemyBullets){

        if(b.sanoraJerk){

            b.jerkDelay--;

        if(b.jerkDelay<=0){

            b.jerkTimer++;

            if(b.jerkTimer%120<60){

                let a=
                    Math.atan2(b.vy,b.vx)+
                    (Math.random()<0.5?-0.1:0.1);

                let speed=Math.hypot(b.vx,b.vy);

                b.vx=
                    Math.cos(a)*speed;

                b.vy=
                    Math.sin(a)*speed;

            }

        }

    }

}

}

    else if(cycle<510){
    if(skillTimer===0){
if(boss.x>-canvas.width-100){
    boss.x-=4;
}

        dualBoss.x+=
            (200-dualBoss.x)*0.025;

        dualBoss.y+=
            (100-dualBoss.y)*0.025;

        if(Math.abs(dualBoss.x-200)<1){
            dualBoss.x=200;
        }

        if(Math.abs(dualBoss.y-100)<1){
            dualBoss.y=100;
        }
}
        if(frame%12===0){

            let y=
                80+
                Math.random()*
                (canvas.height-160);

            for(let i=0;i<5;i++){

                enemyBullets.push({

                    x:
                        -15-i*25,

                    y:
                        y+i*8,

                    vx:4,

                    vy:
                        (player.y-y)*0.003,

                    r:6

                });

                enemyBullets.push({

                    x:
                        canvas.width+
                        15+
                        i*25,

                    y:
                        y-i*8,

                    vx:-4,

                    vy:
                        (player.y-y)*0.003,

                    r:6

                });

            }

        }

        if(frame%20===0){

            let x=
                Math.random()*
                canvas.width;

            enemyBullets.push({

                x:x,

                y:-15,

                vx:
                    (Math.random()-0.5)*2,

                vy:4,

                r:5

            });

        }

    }

    else{

        if(frame%1===0){

            player.controlJitterX=
                (Math.random()<0.5?-1:1)*5;

            player.controlJitterY=
                (Math.random()<0.5?-1:1)*5;

            player.controlJitterTimer=4;

        }

        if(player.controlJitterTimer>0){

            player.x+=
                player.controlJitterX;

            player.y+=
                player.controlJitterY;

            player.controlJitterTimer--;

        }

    if(cycle<690){
    if(skillTimer===0){
    if(dualBoss.x<canvas.width+100){
        dualBoss.x+=4;
    }

    boss.x+=(200-boss.x)*0.025;
    boss.y+=(100-boss.y)*0.025;

    if(Math.abs(boss.x-200)<1){
        boss.x=200;
    }

    if(Math.abs(boss.y-100)<1){
        boss.y=100;
    }
}
        if(frame%4===0){
            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );
            for(let i = 0; i < 2; i++){

                let a = base +
                frame * 0.15 *
                (i === 0 ? 1 : -1);

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*5,
                    vy:Math.sin(a)*5,

                    r:5

                });

            }

        }

}

    if(cycle>=690){
    if(skillTimer===0){
        boss.x+=
            (70-boss.x)*0.025;

        boss.y+=
            (100-boss.y)*0.025;

        dualBoss.x+=
            (canvas.width-70-dualBoss.x)*0.025;

        dualBoss.y+=
            (100-dualBoss.y)*0.025;

        if(Math.abs(boss.x-70)<1){
            boss.x=70;
        }

        if(Math.abs(boss.y-100)<1){
            boss.y=100;
        }

        if(Math.abs(dualBoss.x-(canvas.width-70))<1){
            dualBoss.x=canvas.width-70;
        }

        if(Math.abs(dualBoss.y-100)<1){
            dualBoss.y=100;
        }
}
        if(frame%5===0){

            let y=
                170+
                Math.sin(frame*0.065)*150;

            for(let i=0;i<3;i++){

                enemyBullets.push({

                    x:
                        dualBoss.x+i*12,

                    y:
                        y+i*25,

                    vx:-4.8-i*0.25,

                    vy:
                        Math.sin(frame*0.04+i)*0.7,

                    r:4

                });

            }

        }

        if(frame%10===0){

            let y=
                280+
                Math.sin(frame*0.05+2)*120;

            enemyBullets.push({

                x:
                    canvas.width+10,

                y:y,

                vx:-3.8,

                vy:0,

                r:3

            });

        }

    }

}

}
else if(stage===35){
let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){
        if(frame%40===0){
            let y=Math.random()*canvas.height;
            for(let i=0;i<30;i++){
                enemyBullets.push({
                    x:100-i*15,
                    y:y,
                    vx:3,
                    vy:0,
                    r:6
                });
            }
        }
    }
    else if(cycle<600){
        if(frame%35===0){
            let side=Math.random()<0.5?-1:1;
            for(let i=0;i<6;i++){
                enemyBullets.push({
                    x:side===-1?-20:canvas.width+20,
                    y:60+i*70,
                    vx:side===-1?3:-3,
                    vy:0,
                    r:6,
                    turnTimer:35
                });
            }
        }
        for(let b of enemyBullets){
            if(b.turnTimer!==undefined&&b.turnTimer>0){
                b.turnTimer--;
                if(b.turnTimer===0){
                    let a=Math.atan2(player.y-b.y,player.x-b.x);
                    let speed=3.5;
                    b.vx=Math.cos(a)*speed;
                    b.vy=Math.sin(a)*speed;
                    b.turnTimer=-1;
                }
            }
        }
    }
else{
    if(frame%3===0){
        let a = frame * 0.09;
        for(let i=0;i<8;i++){
            let speed=3+i/2;
            enemyBullets.push({
                x:boss.x,
                y:boss.y,
                vx:Math.cos(a)*speed,
                vy:Math.sin(a)*speed,
                r:6
            });
        }
    }
}
}

else if(stage===36){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.2)?1500:boss.hp<=Math.floor(boss.maxHp*0.4)?1200:boss.hp<=Math.floor(boss.maxHp*0.6)?900:boss.hp<=Math.floor(boss.maxHp*0.8)?600:300);

    if(cycle<300){

        if(frame%45===0){

            let cx=
                50+
                Math.random()*
                (canvas.width-100);

            let cy=-30;

            for(let i=0;i<10;i++){

                let a=
                    -Math.PI/2+
                    i*Math.PI*2/10;

                let radius=
                    i%2===0
                    ?35
                    :15;

                enemyBullets.push({

                    x:
                        cx+
                        Math.cos(a)*radius,

                    y:
                        cy+
                        Math.sin(a)*radius,

                    vx:
                        Math.cos(a)*1.5,

                    vy:2.5,

                    r:5

                });

            }

        }

    }

    else if(cycle<600){

        if(frame%1===0){

            for(let i=0;i<2;i++){

                let angle=
                    Math.random()*
                    Math.PI*2;

                let speed=
                    4.2+
                    Math.random()*2.8;

                let size=
                    3+
                    Math.random()*6;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:
                        Math.cos(angle)*speed,

                    vy:
                        Math.sin(angle)*speed,

                    r:size

                });

            }

        }

    }
    else if(cycle<900){
        if(frame%12===0){

            let y=
                80+
                Math.random()*
                (canvas.height-160);

            for(let i=0;i<5;i++){

                enemyBullets.push({

                    x:
                        -15-i*25,

                    y:
                        y+i*8,

                    vx:4,

                    vy:
                        (player.y-y)*0.003,

                    r:6

                });

                enemyBullets.push({

                    x:
                        canvas.width+
                        15+
                        i*25,

                    y:
                        y-i*8,

                    vx:-4,

                    vy:
                        (player.y-y)*0.003,

                    r:6

                });

            }

        }

        if(frame%20===0){

            let x=
                Math.random()*
                canvas.width;

            enemyBullets.push({

                x:x,

                y:-15,

                vx:
                    (Math.random()-0.5)*2,

                vy:4,

                r:5

            });

        }

}
    else if(cycle<1200){
let local=cycle%80;

if(local===0){
    window.circleRotate=(Math.random()<0.5?-1:1)*(0.015+Math.random()*0.035);
    window.circleSpeed=2+Math.random()*4;
}

if(local<30){
    let angle=local*Math.PI*2/30+frame*window.circleRotate;

    enemyBullets.push({
        x:boss.x+Math.cos(angle)*65,
        y:boss.y+Math.sin(angle)*65,
        vx:0,vy:0,r:5,
        hellCircle:true,
        circleAngle:angle,
        circleRotate:window.circleRotate,
        circleSpeed:window.circleSpeed,
        hellStart:true
    });
}

    if(frame%15===0){

        let a=frame*0.1;

        for(let i=0;i<20;i++){

            let angle=a+i*Math.PI*2/20;

            let hell=i%2===0;

            enemyBullets.push({
                x:boss.x,
                y:boss.y,
                vx:Math.cos(angle)*(hell?4:2),
                vy:Math.sin(angle)*(hell?4:2),
                r:hell?5:9,
                atom:true,
                atomB:angle,
                atomC:hell?0.04:-0.04,
                atomD:hell
            });

        }

    }

    for(let b of enemyBullets){

        if(b.atom){

            b.atomB+=b.atomC;

            let speed=Math.hypot(b.vx,b.vy);

            b.vx=Math.cos(b.atomB)*speed;
            b.vy=Math.sin(b.atomB)*speed;

        }

    }

        if(frame%5===0){

            let baseAngle=
                frame*0.04;

            for(let i=0;i<12;i++){

                let angle=
                    baseAngle+
                    i*Math.PI*2/12;

                enemyBullets.push({

                    x:
                        boss.x+
                        Math.cos(angle)*30,

                    y:
                        boss.y+
                        Math.sin(angle)*30,

                    vx:
                        Math.cos(angle)*2,

                    vy:
                        Math.sin(angle)*2,

                    r:4,

                    hellOrbit:true,

                    hellAngle:angle,

                    hellRadius:30,

                    hellSpeed:
                        0.025+
                        (i%3)*0.01

                });

            }

        }


        for(let b of enemyBullets){

            if(b.hellOrbit){

                b.hellRadius+=0.8;

                b.hellAngle+=b.hellSpeed;

                if(b.orbitRadius>180){

                    b.orbitRadius=30;

                }

                b.x=
                    boss.x+
                    Math.cos(b.hellAngle)*
                    b.hellRadius;

                b.y=
                    boss.y+
                    Math.sin(b.hellAngle)*
                    b.hellRadius;

            }

        }

}

    else{

        if(frame%30===0){

            let y=
                70+
                Math.random()*
                (canvas.height-140);

            for(let i=0;i<8;i++){

                enemyBullets.push({

                    x:-10-i*18,

                    y:y,

                    vx:3.5,

                    vy:0,

                    r:6

                });

                enemyBullets.push({

                    x:
                        canvas.width+
                        10+
                        i*18,

                    y:y,

                    vx:-3.5,

                    vy:0,

                    r:6

                });

            }

        }

        if(frame%18===0){

            let x=
                Math.random()*
                canvas.width;

            enemyBullets.push({

                x:x,

                y:-10,

                vx:
                    (Math.random()-0.5)*1.5,

                vy:3,

                r:4

            });

        }
    if(skillTimer===0){
        if(frame%60===0){

            for(let i=0;i<2;i++){

                enemies.push({

                    x:
                        Math.random()*
                        canvas.width,

                    y:-20,

                    w:20,
                    h:20,

                    vx:0,
                    vy:0,

                    speed:3,

                    hp:40,

                    shootTimer:0

                });

            }

        }
}
        for(let e of enemies){

            if(e.shootTimer===undefined)
                e.shootTimer=0;

            e.shootTimer++;

            if(e.shootTimer%30===0){

                let angle=
                    Math.PI/2;

                enemyBullets.push({

                    x:e.x,
                    y:e.y,

                    vx:
                        Math.cos(angle)*2,

                    vy:
                        Math.sin(angle)*2,

                    r:5

                });

            }

        }

    }

}

else if(stage===36.5){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?600:300);

    if(cycle<300){

        if(frame%20===0){

            let side=
                Math.random()<0.5
                ?-1
                :1;

            let y=
                Math.random()*
                canvas.height;

            enemyBullets.push({

                x:
                    side===-1
                    ?-15
                    :canvas.width+15,

                y:y,

                vx:
                    side===-1
                    ?2.2
                    :-2.2,

                vy:0,

                r:7,

                homing:120

            });

        }

        for(let b of enemyBullets){
b.homing--;
            if(b.homing>0){

                let angle=
                    Math.atan2(
                        player.y-b.y,
                        player.x-b.x
                    );

                b.vx+=
                    Math.cos(angle)*0.025;

                b.vy+=
                    Math.sin(angle)*0.025;

                let speed=
                    Math.hypot(
                        b.vx,
                        b.vy
                    );

                if(speed>2.8){

                    b.vx=
                        b.vx/speed*2.8;

                    b.vy=
                        b.vy/speed*2.8;

                }

            }

        }

    }

    else{
    if(skillTimer===0){
        if(frame%30===0){

            for(let i=0;i<10;i++){

                let a=
                    i*Math.PI*2/10;

enemies.push({

    x:boss.x,

    y:boss.y,

    w:10,
    h:10,

    vx:Math.cos(a)*4.5,
    vy:0,

    speed:Math.sin(a)*4.5,

    hp:10,

    shootTimer:0

});

            }

        }
}
        for(let e of enemies){

            if(e.shootTimer===undefined)
                e.shootTimer=0;

            e.shootTimer++;

            if(e.shootTimer%50===0){

            for(let i=0;i<8;i++){

                let a=
                    i*Math.PI*2/8+
            frame*0.08;

                enemyBullets.push({

                    x:e.x,
                    y:e.y,

                    vx:Math.cos(a)*2.5,
                    vy:Math.sin(a)*2.5,

                    r:6

                });

            }

            }

        }

    }

}

else if(stage===37){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.1)?1680:boss.hp<=Math.floor(boss.maxHp*0.2)?1560:boss.hp<=Math.floor(boss.maxHp*0.3)?1340:boss.hp<=Math.floor(boss.maxHp*0.4)?1020:boss.hp<=Math.floor(boss.maxHp*0.5)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?780:boss.hp<=Math.floor(boss.maxHp*0.7)?660:boss.hp<=Math.floor(boss.maxHp*0.8)?540:boss.hp<=Math.floor(boss.maxHp*0.9)?420:120);

    if(cycle<120){

        if(frame%45===0){

let cx=
    50+
    Math.random()*
    (canvas.width-100);

let cy=-20;

for(let i=0;i<8;i++){

    enemyBullets.push({

        x:cx,

        y:cy+i*12,

        vx:0,

        vy:3,

        r:6

    });

}

for(let i=0;i<5;i++){

    enemyBullets.push({

        x:
            cx-12-i*8,

        y:
            cy+78-i*12,

        vx:0,

        vy:3,

        r:6

    });

    enemyBullets.push({

        x:
            cx+12+i*8,

        y:
            cy+78-i*12,

        vx:0,

        vy:3,

        r:6

    });

}

        }

    }

    else if(cycle<420){

        if(frame%80===0){

            let gap=
                70+
                Math.random()*
                (canvas.width-100);

            for(let i=0;i<30;i++){

                let x=
                    i*(canvas.width/29);

                if(
                    x<gap-35 ||
                    x>gap+35
                ){

                    enemyBullets.push({

                        x:x,
                        y:-10,

                        vx:0,
                        vy:3,

                        r:5

                    });

                }

            }

        }

    }

    else if(cycle<540){

        if(frame%30===0){

            let cx=
                60+
                Math.random()*
                (canvas.width-120);

            let cy=-70;


            // THÂN NHÀ

            for(let row=0;row<5;row++){

                for(let col=0;col<5;col++){

                    enemyBullets.push({

                        x:
                            cx-30+
                            col*15,

                        y:
                            cy+35+
                            row*15,

                        vx:0,
                        vy:3,

                        r:4

                    });

                }

            }


            // MÁI

            for(let row=0;row<3;row++){

                for(let col=0;col<=row;col++){

                    enemyBullets.push({

                        x:
                            cx-
                            15+
                            row*15+
                            col*15,

                        y:
                            cy+
                            row*10,

                        vx:0,
                        vy:3,

                        r:4

                    });

                }

            }

        }

    }

    else if(cycle<660){

        if(frame%35===0){

            for(let building=0;building<5;building++){

                let height=
                    3+
                    Math.floor(
                        Math.random()*4
                    );

                let x=
                    building*80+
                    15;

                for(let row=0;row<height;row++){

                    for(let col=0;col<3;col++){

                        enemyBullets.push({

                            x:
                                x+
                                col*12,

                            y:
                                -20-
                                row*12,

                            vx:0,
                            vy:3.2,

                            r:4

                        });

                    }

                }

            }

        }

    }

    else if(cycle<780){

        if(frame%40===0){

            let cx=
                canvas.width/2;

            let cy=-70;


            // HÌNH TRÒN

            for(let i=0;i<16;i++){

                let a=
                    i*Math.PI*2/16;

                enemyBullets.push({

                    x:
                        cx+
                        Math.cos(a)*45,

                    y:
                        cy+
                        Math.sin(a)*45,

                    vx:0,
                    vy:3,

                    r:5

                });

            }


            // LÕI

            for(let i=0;i<5;i++){

                enemyBullets.push({

                    x:
                        cx+
                        (i-2)*12,

                    y:cy,

                    vx:0,
                    vy:3,

                    r:4

                });

            }

        }

    }

    else if(cycle<900){

        if(frame%25===0){

            let cx=
                Math.random()*
                canvas.width;

            let cy=-30;


            for(let i=-4;i<=4;i++){

                enemyBullets.push({

                    x:cx+i*14,

                    y:cy,

                    vx:0,
                    vy:3.5,

                    r:4

                });

            }


            for(let i=1;i<=4;i++){

                enemyBullets.push({

                    x:cx,

                    y:cy-i*14,

                    vx:0,
                    vy:3.5,

                    r:4

                });

            }

        }

    }

else if(cycle<1020){

    if(frame%20===0){

        let side=
            Math.random()<0.5
            ?-1
            :1;

        let cy=
            100+
            Math.random()*
            (canvas.height-200);

        let vx=
            side===-1
            ?2.8
            :-2.8;

        for(let i=0;i<8;i++){
            let a=
                i*Math.PI*2/8;
            enemyBullets.push({
                x:
                    side===-1
                    ?-20+Math.cos(a)*10
                    :canvas.width+20+Math.cos(a)*10,
                y:
                    cy-90+
                    Math.sin(a)*10,
                vx:vx,
                vy:0,
                r:5
            });
        }

        for(let i=0;i<4;i++){
            enemyBullets.push({
                x:
                    side===-1
                    ?-20
                    :canvas.width+20,
                y:
                    cy-75-i*10,
                vx:vx,
                vy:0,
                r:5
            });
        }

        for(let i=-2;i<=2;i++){

            enemyBullets.push({

                x:
                    side===-1
                    ?-20+i*12
                    :canvas.width+20+i*12,

                y:
                    cy-65-Math.abs(i)*5,

                vx:vx,
                vy:0,

                r:5

            });

        }

        for(let i=-1;i<=1;i++){

            enemyBullets.push({

                x:
                    side===-1
                    ?-20+i*10
                    :canvas.width+20+i*10,

                y:
                    cy-35,

                vx:vx,
                vy:0,

                r:5

            });

        }

    }

}

    else if(cycle<1340){

if(frame%55===0){

    let startX=Math.random()*(canvas.width-180);
    let baseY=-20;
    let maxHeight=90;

    for(let building=0;building<5;building++){

        let x=startX+building*45;
        let height=40+(building%3)*25;
        let bottomY=baseY+maxHeight;
        let topY=bottomY-height;

        for(let y=0;y<height;y+=10){

            enemyBullets.push({
                x:x,
                y:bottomY-y,
                vx:0,
                vy:3,
                r:5
            });

            enemyBullets.push({
                x:x+30,
                y:bottomY-y,
                vx:0,
                vy:3,
                r:5
            });

        }

        for(let x2=0;x2<=30;x2+=10){

            enemyBullets.push({
                x:x+x2,
                y:topY,
                vx:0,
                vy:3,
                r:5
            });

        }

        for(let y=15;y<height;y+=20){

            enemyBullets.push({
                x:x+10,
                y:bottomY-y,
                vx:0,
                vy:3,
                r:4
            });

            enemyBullets.push({
                x:x+20,
                y:bottomY-y,
                vx:0,
                vy:3,
                r:4
            });

        }

    }

}

    }

    else if(cycle<1560){

        if(frame%30===0){

            let cx=
                Math.random()*
                canvas.width;

            let cy=-40;


            for(let i=0;i<18;i++){

                let a=
                    i*Math.PI*2/18;

                enemyBullets.push({

                    x:
                        cx+
                        Math.cos(a)*30,

                    y:
                        cy+
                        Math.sin(a)*30,

                    vx:
                        Math.cos(a)*2,

                    vy:
                        2.5+
                        Math.sin(a)*0.5,

                    r:5

                });

            }

        }

    }

    else{

        if(frame%15===0){

            let x=
                Math.random()*
                canvas.width;

            enemyBullets.push({

                x:x,
                y:-10,

                vx:
                    (Math.random()-0.5)*2,

                vy:3.5,

                r:4

            });

        }


        if(frame%40===0){

            let cx=
                canvas.width/2;

            let cy=
                130;


            // KHUNG THẾ GIỚI

            for(let i=0;i<16;i++){

                let a=
                    i*Math.PI*2/16;

                enemyBullets.push({

                    x:
                        cx+
                        Math.cos(a)*100,

                    y:
                        cy+
                        Math.sin(a)*100,

                    vx:
                        Math.cos(a)*1.5,

                    vy:
                        Math.sin(a)*1.5,

                    r:5

                });

            }


            // LÕI

            for(let i=0;i<8;i++){

                let a=
                    i*Math.PI*2/8;

                enemyBullets.push({

                    x:cx,
                    y:cy,

                    vx:
                        Math.cos(a)*2.5,

                    vy:
                        Math.sin(a)*2.5,

                    r:4

                });

            }

        }

    }

}

else if(stage===38){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?360:180);

    if(cycle<180){

        if(frame%40===0){

            let a=
                frame*0.04;

            for(let i=0;i<6;i++){

                let angle=
                    a+
                    i*Math.PI*2/6;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(angle)*2,
                    vy:Math.sin(angle)*2,

                    r:5

                });

            }

        }

    }

    else{

        if(frame%50===0){

            for(let i=0;i<3;i++){

                let x=
                    60+i*140;

                enemyBullets.push({

                    x:x,
                    y:-10,

                    vx:0,
                    vy:2.5,

                    r:5

                });

            }

        }

        if(frame%40===0){

            let a=
                frame*0.04;

            for(let i=0;i<4;i++){

                let angle=
                    a+
                    i*Math.PI*2/4;

                enemyBullets.push({

                    x:helpBoss.x,
                    y:helpBoss.y,

                    vx:Math.cos(angle)*2,
                    vy:Math.sin(angle)*2,

                    r:5

                });

            }

        }

    }

}

else if(stage===39){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?720:boss.hp<=Math.floor(boss.maxHp*0.6)?420:120);

    if(cycle<120){

        if(frame%2===0){

            let a=Math.PI/2;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,

                    r:4,

                    changeDirectionTimer:true

                });

            }

    }

    else if(cycle<420){

        if(frame%25===0){

            let angle=
                frame*0.08;

            for(let i=0;i<16;i++){

                let a=
                    angle+
                    i*Math.PI*2/16;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,

                    r:4,

                    changeDirectionTimers:45

                });

            }

        }


        for(let b of enemyBullets){

            if(b.changeDirectionTimers!==undefined){

                b.changeDirectionTimers--;

                if(b.changeDirectionTimers===0){

                    let angle=
                        Math.random()*Math.PI*2;

                    let speed=
                        Math.hypot(b.vx,b.vy);

                    b.vx=
                        Math.cos(angle)*speed;

                    b.vy=
                        Math.sin(angle)*speed;

                    delete b.changeDirectionTimers;

                }

            }

        }

    }

    else{
let speed = -4;
let curveSpeed = -0.05;
    if(frame%30===0){

        let base=Math.atan2(
            player.y-boss.y,
            player.x-boss.x
        );

        for(let i=-2;i<=2;i++){

            let a=base+i*0.18;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*speed,
                vy:Math.sin(a)*speed,

                curve:(i<0?-1:1)*curveSpeed,

                r:5

            });

        }

    }

    for(let b of enemyBullets){

        if(b.curve){

            let ang=Math.atan2(b.vy,b.vx);

            let sp=Math.hypot(b.vx,b.vy);

            let na=ang+b.curve;

            b.vx=Math.cos(na)*sp;
            b.vy=Math.sin(na)*sp;

        }

    }

    if(frame%30===0){

        for(let i=0;i<20;i++){

            let a=i*Math.PI*2/20;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*2.5,
                vy:Math.sin(a)*2.5,

                swap:80,

                r:5

            });

        }

    }

    for(let b of enemyBullets){

        if(b.swap){

            b.swap--;

            if(b.swap===0){

                let t=b.vx;
                b.vx=b.vy;
                b.vy=-t;

            }

        }

    }

    }

}

else if(stage===40){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){

        if(frame%5===0){

            for(let i=0;i<5;i++){

                let angle=
                    Math.random()*Math.PI*2;

                let speed=
                    1.5+
                    Math.random()*1.5;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(angle)*speed,
                    vy:Math.sin(angle)*speed,

                    r:4

                });

            }

        }

    }

    else if(cycle<600){
        if(frame%4===0){

            let side=
                frame%16===0
                ? -1
                : 1;

            let baseY=
                boss.y+
                (Math.random()-0.5)*100;

            for(let i=0;i<2;i++){

                enemyBullets.push({

                    x:boss.x,
                    y:baseY+i*10,

                    vx:side*(3.6+i*0.35),

                    vy:
                        (player.y-baseY)/
                        Math.max(
                            1,
                            Math.abs(player.y-baseY)
                        )*(2.2+i*0.35),

                    r:4

                });

            }

        }

        if(frame%16===0){

            enemyBullets.push({

                x:boss.x,
                y:boss.y+50,

                vx:-3.2,

                vy:
                    (player.y-boss.y)/
                    Math.max(
                        1,
                        Math.abs(player.y-boss.y)
                    )*2.8,

                r:3

            });

        }
        if(frame%5===0){

            let angle=
                frame*0.025;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(angle)*2,
                vy:Math.sin(angle)*2,

                r:5

            });

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(angle+Math.PI)*3.5,
                vy:Math.sin(angle+Math.PI)*3.5,

                r:5

            });

        }

        if(frame%30===0){

            enemyBullets.push({

                x:
                    Math.random()*
                    (canvas.width-100)+50,

                y:
                    Math.random()*
                    (canvas.height-200)+100,

                vx:0,
                vy:0,

                r:20,

life:300

            });

        }

    }

    else{

        if(frame%5===0){

            enemyBullets.push({

                x:Math.random()*canvas.width,
                y:-10,

                vx:
                    (Math.random()-0.5)*0.8,

                vy:
                    1.2+
                    Math.random()*0.8,

                r:4

            });

        }

    }

}

else if(stage===41){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

if(cycle<300){

let cycle=frame%120;

if(cycle<60 && frame%6===0){

    let direction=Math.floor(frame/120)%2===0?1:-1;
    let patternSpin=frame*0.015*direction;

    for(let i=0;i<16;i++){

        let baseAngle=(i*Math.PI/8)+patternSpin;

        let px=boss.x+Math.cos(baseAngle)*40;
        let py=boss.y+Math.sin(baseAngle)*40;

        let sideAngle=baseAngle+Math.PI/2;
        let spawnOffset=10;

        if(i%2===0){
            px-=Math.cos(sideAngle)*spawnOffset;
            py-=Math.sin(sideAngle)*spawnOffset;
        }else{
            px+=Math.cos(sideAngle)*spawnOffset;
            py+=Math.sin(sideAngle)*spawnOffset;
        }

        enemyBullets.push({
            x:px,
            y:py,
            vx:-Math.cos(baseAngle)*2.5,
            vy:-Math.sin(baseAngle)*2.5,
            r:10
        });
    }
}
}
else if(cycle<600){

    if(frame%30===0){

        let a=
            frame*0.06;

        for(let i=0;i<16;i++){

            let angle=
                a+
                i*Math.PI*2/16;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:
                    Math.cos(angle)*2.5,

                vy:
                    Math.sin(angle)*2.5,

                r:6,

                mind:true,

                mindAngle:angle,

                mindSpeed:
                    i%2===0
                    ?0.035
                    :-0.035

            });

        }

    }

    for(let b of enemyBullets){

        if(b.mind){

            b.mindAngle+=b.mindSpeed;

            let speed=
                Math.hypot(b.vx,b.vy);

            b.vx=
                Math.cos(b.mindAngle)*speed;

            b.vy=
                Math.sin(b.mindAngle)*speed;

        }

    }

}
    else{
        if(frame%4===0){

            let side=
                frame%16===0
                ? -1
                : 1;

            let baseY=
                boss.y+
                (Math.random()-0.5)*100;

            for(let i=0;i<2;i++){

                enemyBullets.push({

                    x:boss.x,
                    y:baseY+i*10,

                    vx:side*(3.6+i*0.35),

                    vy:
                        (player.y-baseY)/
                        Math.max(
                            1,
                            Math.abs(player.y-baseY)
                        )*(2.2+i*0.35),

                    r:4

                });

            }

        }

        if(frame%16===0){

            enemyBullets.push({

                x:boss.x,
                y:boss.y+50,

                vx:-3.2,

                vy:
                    (player.y-boss.y)/
                    Math.max(
                        1,
                        Math.abs(player.y-boss.y)
                    )*2.8,

                r:3

            });

        }
        if(frame%25===0){

            for(let i=-1;i<=1;i++){

                let base=
                    Math.atan2(
                        player.y-boss.y,
                        player.x-boss.x
                    );

                let a=
                    base+i*0.06;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,

                    r:6
                });

            }

        }

}

}
else if(stage===42){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?1500:boss.hp<=Math.floor(boss.maxHp*0.6)?900:300);

if(cycle<300){
    if(boss.y>=100 && skillTimer===0){
        boss.x=200;
        boss.y=100;
}
        if(frame%12===0){

            let y=
                80+
                Math.random()*
                (canvas.height-160);

            for(let i=0;i<5;i++){

                enemyBullets.push({

                    x:
                        -15-i*25,

                    y:
                        y+i*8,

                    vx:4,

                    vy:
                        (player.y-y)*0.003,

                    r:6

                });

                enemyBullets.push({

                    x:
                        canvas.width+
                        15+
                        i*25,

                    y:
                        y-i*8,

                    vx:-4,

                    vy:
                        (player.y-y)*0.003,

                    r:6

                });

            }

        }

        if(frame%20===0){

            let x=
                Math.random()*
                canvas.width;

            enemyBullets.push({

                x:x,

                y:-15,

                vx:
                    (Math.random()-0.5)*2,

                vy:4,

                r:5

            });

        }

        if(frame%5===0){

            let y=
                170+
                Math.sin(frame*0.065)*150;

            for(let i=0;i<3;i++){

                enemyBullets.push({

                    x:
                        boss.x+i*12,

                    y:
                        y+i*25,

                    vx:-4.8-i*0.25,

                    vy:
                        Math.sin(frame*0.04+i)*0.7,

                    r:4,
                    color:"blue"

                });

            }

        }

        if(frame%10===0){

            let y=
                280+
                Math.sin(frame*0.05+2)*120;

            enemyBullets.push({

                x:
                    canvas.width+10,

                y:y,

                vx:-3.8,

                vy:0,

                r:3,
                    color:"blue"

            });

        }
}

else if(cycle<900){
    if(boss.y>=100 && skillTimer===0){
        boss.x=200;
        boss.y=100;
}
if(cycle<=600){
    if(frame%45===0){
    for(let i=0;i<10;i++){
        let a=i*Math.PI*2/10;
        let spawnX=player.x+Math.cos(a)*45;
        let spawnY=player.y+Math.sin(a)*45;

        enemyBullets.push({
            x:spawnX,
            y:spawnY,
            vx:Math.cos(a)*1.7,
            vy:Math.sin(a)*1.7,
            ax:-Math.cos(a)*0.02,
            ay:-Math.sin(a)*0.02,
            r:7,
            age:0,
            delayAim:true
        });
    }
}
}
}
    else{
    if(boss.y>=100 && skillTimer===0 && cycle>=600){
            boss.x=canvas.width/2;
            boss.y=canvas.height/2;
        }
if(cycle<=1200){
if(frame%1===0){
    let a=frame*0.12;

    enemyBullets.push({
        x:boss.x,
        y:boss.y,
        vx:Math.cos(a)*2.8,
        vy:Math.sin(a)*2.8,
        r:4,
        aiming:true,
        aimTimer:0
    });
}
}
    for(let b of enemyBullets){
if(b.aiming){
    b.aimTimer++;

    if(b.aimTimer===41){
        let a=Math.atan2(player.y-b.y,player.x-b.x);
        b.vx=Math.cos(a)*5;
        b.vy=Math.sin(a)*5;
    }

    if(b.aimTimer>=80){
        b.aimTimer=0;
    }
}
}
}
}
else if(stage===43){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.2)?1500:boss.hp<=Math.floor(boss.maxHp*0.4)?1200:boss.hp<=Math.floor(boss.maxHp*0.6)?900:boss.hp<=Math.floor(boss.maxHp*0.8)?600:300);

if(cycle<300){

        if(frame%12===0){

            let y=
                80+
                Math.random()*
                (canvas.height-160);

            for(let i=0;i<5;i++){

                enemyBullets.push({

                    x:
                        -15-i*25,

                    y:
                        y+i*8,

                    vx:4,

                    vy:
                        (player.y-y)*0.003,

                    r:6

                });

                enemyBullets.push({

                    x:
                        canvas.width+
                        15+
                        i*25,

                    y:
                        y-i*8,

                    vx:-4,

                    vy:
                        (player.y-y)*0.003,

                    r:6

                });

            }

        }

        if(frame%20===0){

            let x=
                Math.random()*
                canvas.width;

            enemyBullets.push({

                x:x,

                y:-15,

                vx:
                    (Math.random()-0.5)*2,

                vy:4,

                r:5

            });

        }

}

else if(cycle<600){

    if(frame%30===0){

        let a=
            frame*0.06;

        for(let i=0;i<16;i++){

            let angle=
                a+
                i*Math.PI*2/16;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:
                    Math.cos(angle)*2.5,

                vy:
                    Math.sin(angle)*2.5,

                r:6,

                mind:true,

                mindAngle:angle,

                mindSpeed:
                    i%2===0
                    ?0.035
                    :-0.035

            });

        }

    }

    for(let b of enemyBullets){

        if(b.mind){

            b.mindAngle+=b.mindSpeed;

            let speed=
                Math.hypot(b.vx,b.vy);

            b.vx=
                Math.cos(b.mindAngle)*speed;

            b.vy=
                Math.sin(b.mindAngle)*speed;

        }

    }

}
else if(cycle<900){

        if(frame%5===0){

            let y=
                170+
                Math.sin(frame*0.065)*150;

            for(let i=0;i<3;i++){

                enemyBullets.push({

                    x:
                        boss.x+i*12,

                    y:
                        y+i*25,

                    vx:-4.8-i*0.25,

                    vy:
                        Math.sin(frame*0.04+i)*0.7,

                    r:4,
                    color:"blue"

                });

            }

        }

        if(frame%10===0){

            let y=
                280+
                Math.sin(frame*0.05+2)*120;

            enemyBullets.push({

                x:
                    canvas.width+10,

                y:y,

                vx:-3.8,

                vy:0,

                r:3,
                    color:"blue"

            });

        }

}
else if(cycle<1200){
    if(frame%24===0){

        let a=frame*0.08;

        for(let i=0;i<10;i++){

            let angle=a+i*Math.PI*2/10;

            enemyBullets.push({
                x:boss.x,
                y:boss.y,
                vx:Math.cos(angle)*3.5,
                vy:Math.sin(angle)*3.5,
                r:6,
                cleanse:true,
                cleanseAngle:angle,
                cleanseSpeed:0.025
            });

        }

    }

    for(let b of enemyBullets){

        if(b.cleanse){

            b.cleanseAngle+=b.cleanseSpeed;

            let speed=Math.hypot(b.vx,b.vy);

            b.vx=Math.cos(b.cleanseAngle)*speed;
            b.vy=Math.sin(b.cleanseAngle)*speed;

        }

    }

}
    else{

        if(frame%10===0){

            for(let i=0;i<2;i++){

                enemyBullets.push({

                    x:
                        Math.random()*canvas.width,

                    y:
                        -10-i*15,

                    vx:
                        (Math.random()-0.5)*1.5,

                    vy:
                        4.5+
                        Math.random()*2,

                    r:3

                });

            }

        }

        if(frame%15===0){

            let y=
                80+
                Math.random()*
                (canvas.height-180);

            for(let i=0;i<3;i++){

                enemyBullets.push({

                    x:
                        canvas.width+
                        i*12,

                    y:y+i*8,

                    vx:-4.5,

                    vy:0.4,

                    r:3

                });

            }

        }

}

}
else if(stage===43.5){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?600:300);

if(cycle<300){

        if(frame%12===0){

            let y=
                80+
                Math.random()*
                (canvas.height-160);

            for(let i=0;i<5;i++){

                enemyBullets.push({

                    x:
                        -15-i*25,

                    y:
                        y+i*8,

                    vx:4,

                    vy:
                        (player.y-y)*0.003,

                    r:6

                });

                enemyBullets.push({

                    x:
                        canvas.width+
                        15+
                        i*25,

                    y:
                        y-i*8,

                    vx:-4,

                    vy:
                        (player.y-y)*0.003,

                    r:6

                });

            }

        }

        if(frame%20===0){

            let x=
                Math.random()*
                canvas.width;

            enemyBullets.push({

                x:x,

                y:-15,

                vx:
                    (Math.random()-0.5)*2,

                vy:4,

                r:5

            });

        }

}

    else{

    if(frame%30===0){

        let a=
            frame*0.06;

        for(let i=0;i<16;i++){

            let angle=
                a+
                i*Math.PI*2/16;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:
                    Math.cos(angle)*2.5,

                vy:
                    Math.sin(angle)*2.5,

                r:6,

                mind:true,

                mindAngle:angle,

                mindSpeed:
                    i%2===0
                    ?0.035
                    :-0.035

            });

        }

    }

    for(let b of enemyBullets){

        if(b.mind){

            b.mindAngle+=b.mindSpeed;

            let speed=
                Math.hypot(b.vx,b.vy);

            b.vx=
                Math.cos(b.mindAngle)*speed;

            b.vy=
                Math.sin(b.mindAngle)*speed;

        }

    }

}

}

else if(stage===44){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.1)?3000:boss.hp<=Math.floor(boss.maxHp*0.2)?2700:boss.hp<=Math.floor(boss.maxHp*0.3)?2400:boss.hp<=Math.floor(boss.maxHp*0.4)?2100:boss.hp<=Math.floor(boss.maxHp*0.5)?1800:boss.hp<=Math.floor(boss.maxHp*0.6)?1500:boss.hp<=Math.floor(boss.maxHp*0.7)?1200:boss.hp<=Math.floor(boss.maxHp*0.8)?900:boss.hp<=Math.floor(boss.maxHp*0.9)?600:300);

    if(cycle<300){
        if(frame%1===0){

            let a=
                frame*0.12;

            enemyBullets.push({

                x:
                    boss.x,

                y:
                    boss.y,

                vx:
                    Math.cos(a)*2.8,

                vy:
                    Math.sin(a)*2.8,

                r:4,

                eternity:true,

                eternityAngle:a,

                eternitySpeed:2.8,

                eternityTime:0

            });

        }

        for(let b of enemyBullets){

            if(b.eternity){

                b.eternityTime++;

                // Đi ra ngoài
                if(b.eternityTime<70){

                    b.eternitySpeed+=0.02;

                }

                // Giảm tốc rồi quay ngược
                else{

                    b.eternitySpeed-=0.08;

                }

                b.vx=
                    Math.cos(b.eternityAngle)*
                    b.eternitySpeed;

                b.vy=
                    Math.sin(b.eternityAngle)*
                    b.eternitySpeed;

            }

        }

}
    else if(cycle<600){
        if(frame%8===0){

            let x=
                Math.random()*canvas.width;

            enemyBullets.push({

                x:x,
                y:-8,

                vx:0,
                vy:3.2,

                r:4

            });

        }
        if(frame%10===0){

            enemyBullets.push({

                x:
                    Math.random()*
                    (canvas.width-100)+50,

                y:
                    Math.random()*
                    (canvas.height-200)+100,

                vx:0,
                vy:0,

                r:20,

                life:300

            });

        }

    }
    else if(cycle<900){
        if(frame%10===0){

            enemyBullets.push({

                x:Math.random()*canvas.width,

                y:
                    50+
                    Math.random()*
                    (canvas.height-100),

                vx:0,
                vy:0,

                r:10,

luck:60

            });

        }
}
    else if(cycle<1200){

let speed = -4;
let curveSpeed = -0.05;
    if(frame%18===0){

        let base=Math.atan2(
            player.y-boss.y,
            player.x-boss.x
        );

        for(let i=-3;i<=3;i++){

            let a=base+i*0.18;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*speed,
                vy:Math.sin(a)*speed,

                curve:(i<0?-1:1)*curveSpeed,

                r:5

            });

        }

    }

    for(let b of enemyBullets){

        if(b.curve){

            let ang=Math.atan2(b.vy,b.vx);

            let sp=Math.hypot(b.vx,b.vy);

            let na=ang+b.curve;

            b.vx=Math.cos(na)*sp;
            b.vy=Math.sin(na)*sp;

        }

    }

    }

    else if(cycle<1500){

        if(frame%6===0){

            let baseAngle=
                frame*0.035;

            for(let i=0;i<16;i++){

                let angle=
                    baseAngle+
                    i*Math.PI*2/16;

                enemyBullets.push({

                    x:
                        boss.x,

                    y:
                        boss.y,

                    vx:
                        Math.cos(angle)*3,

                    vy:
                        Math.sin(angle)*3,

                    r:4,

                    eternalReturn:true,

                    returnAngle:angle,

                    returnSpeed:3,

                    returnTime:0

                });

            }

        }


        for(let b of enemyBullets){

            if(b.eternalReturn){

                b.returnTime++;

                // Bay ra
                if(b.returnTime<80){

                    b.returnSpeed=3;

                }

                // Bay ngược vào
                else if(b.returnTime<160){

                    b.returnSpeed=-3;

                }

                // Bắt đầu lại chu kỳ
                else{

                    b.returnTime=0;

                }

                b.vx=
                    Math.cos(b.returnAngle)*
                    b.returnSpeed;

                b.vy=
                    Math.sin(b.returnAngle)*
                    b.returnSpeed;

            }

        }

    }

    else if(cycle<1800){

    if(frame%12===0){

        let a=frame*0.08;

        for(let i=0;i<10;i++){

            let angle=a+i*Math.PI*2/10;

            enemyBullets.push({
                x:boss.x,
                y:boss.y,
                vx:Math.cos(angle)*3.5,
                vy:Math.sin(angle)*3.5,
                r:6,
                eternity:true,
                eternityAngle:angle,
                eternitySpeed:0.025
            });

        }

    }

    for(let b of enemyBullets){

        if(b.eternity){

            b.eternityAngle+=b.eternitySpeed;

            let speed=Math.hypot(b.vx,b.vy);

            b.vx=Math.cos(b.eternityAngle)*speed;
            b.vy=Math.sin(b.eternityAngle)*speed;

        }

    }

}
    else if(cycle<2100){
        if(frame%80===0){

            let base=
                frame*0.055;

            for(let i=0;i<8;i++){

                let a=
                    base+
                    i*Math.PI*2/8;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:
                        Math.cos(a)*2.8,

                    vy:
                        Math.sin(a)*2.8,

                    r:5,

reflectIn:Infinity

                });

            }

        }
    for(let b of enemyBullets){
if(b.reflectIn){

    if((b.x<b.r && b.vx<0) || (b.x>canvas.width-b.r && b.vx>0)){
        b.vx=-b.vx;
    }

    if((b.y<b.r && b.vy<0) || (b.y>canvas.height-b.r && b.vy>0)){
        b.vy=-b.vy;
    }
}
}
}
    else if(cycle<2400){
        if(frame%1===0){
            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );
            for(let i = 0; i < 2; i++){

                let a = base +
                frame * 0.15 *
                (i === 0 ? 1 : -1);

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*5,
                    vy:Math.sin(a)*5,

                    r:5

                });

            }

        }
}
    else if(cycle<2700){
        if(frame%45===0){

            let side=frame%90===0?0:canvas.width;

            for(let i=0;i<13;i++){

                enemyBullets.push({
                    x:side,
                    y:canvas.height-i*35,
                    vx:side===0?3.5:-3.5,
                    vy:-1.5,
                    r:6
                });

            }

        }

        if(frame%45===0){

            let side=frame%90===0?canvas.width:0;

            for(let i=0;i<13;i++){

                enemyBullets.push({
                    x:side,
                    y:i*35,
                    vx:side===0?3.5:-3.5,
                    vy:1.5,
                    r:6
                });

            }

        }
}
    else{

    if(frame%150===0){

            let base=Math.PI/-2;

            for(let i=-1;i<=1;i++){

                let a=
                    base+
                    i*0.25;

for(let j=0;j<10;j++){
    setTimeout(()=>{
        enemyBullets.push({
            x:boss.x,
            y:boss.y,
            vx:Math.cos(a)*4,
            vy:Math.sin(a)*4,
            r:5,
            reflectAim:2
        });
    },j*200);
}

        }

}

}
}

else if(stage===44.5){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?600:300);

    if(cycle<300){

        if(frame%20===0){

            let base=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

            for(let i=-4;i<=4;i++){

                let a=
                    base+
                    i*0.13;

                let speed=
                    3.2+
                    Math.abs(i)*0.25;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*speed,
                    vy:Math.sin(a)*speed,

                    r:7

                });

            }

        }

    }

    else{

        if(frame%10===0){

            let x=Math.random()*canvas.width;

            enemyBullets.push({

                x:x,
                y:-10,

                vx:0,
                vy:2+Math.random()*2,

                r:Math.random() < 0.5 ? 3 : 5,

            });

            enemyBullets.push({

                x:x,
                y:-10,

                vx:(Math.random()-0.5)*3,
                vy:2+Math.random()*2,

                r:Math.random() < 0.5 ? 3 : 5,

        });

        }

    }

    }

else if(stage===45){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.1)?3000:boss.hp<=Math.floor(boss.maxHp*0.2)?2700:boss.hp<=Math.floor(boss.maxHp*0.3)?2400:boss.hp<=Math.floor(boss.maxHp*0.4)?2100:boss.hp<=Math.floor(boss.maxHp*0.5)?1800:boss.hp<=Math.floor(boss.maxHp*0.6)?1500:boss.hp<=Math.floor(boss.maxHp*0.7)?1200:boss.hp<=Math.floor(boss.maxHp*0.8)?900:boss.hp<=Math.floor(boss.maxHp*0.9)?600:300);

    if(cycle<300){

        if(frame%50===0){

            for(let i=0;i<4;i++){

                enemyBullets.push({

                    x:
                        80+
                        i*(canvas.width-160)/3,

                    y:
                        80,

                    vx:0,
                    vy:0,

                    r:10,

                    engineer:true,
                    delay:45

                });

            }

        }

        for(let b of enemyBullets){

            if(b.engineer){

                if(b.delay>0){

                    b.delay--;

                }else if(!b.fired){

                    let angle=
                        Math.atan2(
                            player.y-b.y,
                            player.x-b.x
                        );

                    b.vx=
                        Math.cos(angle)*3;

                    b.vy=
                        Math.sin(angle)*3;

                    b.fired=true;

                }else{

                    b.x+=b.vx;
                    b.y+=b.vy;

                }

            }

        }

    }

    else if(cycle<600){

        if(frame%60===0){

            let positions=[

                [canvas.width/2,80],
                [canvas.width/2,canvas.height-80],
                [80,canvas.height/2],
                [canvas.width-80,canvas.height/2]

            ];

            for(let p of positions){

                enemyBullets.push({

                    x:p[0],
                    y:p[1],

                    vx:0,
                    vy:0,

                    r:9,

                    engineer:true,
                    delay:70

                });

            }

        }

        for(let b of enemyBullets){

            if(b.engineer){

                if(b.delay>0){

                    b.delay--;

                }else if(!b.fired){

                    let angle=
                        Math.atan2(
                            player.y-b.y,
                            player.x-b.x
                        );

                    b.vx=Math.cos(angle)*2.7;
                    b.vy=Math.sin(angle)*2.7;

                    b.fired=true;

                }else{

                    b.x+=b.vx;
                    b.y+=b.vy;

                }

            }

        }

    }


    // =================================================
    // PATTERN 3 - SPREAD CANNONS
    // Một thiết bị bắn thành chùm
    // =================================================

    else if(cycle<900){

        if(frame%75===0){

            enemyBullets.push({

                x:
                    Math.random()*
                    (canvas.width-100)+50,

                y:
                    Math.random()*
                    (canvas.height-200)+100,

                vx:0,
                vy:0,

                r:11,

                engineer:true,
                delay:50,
                spread:7,
life:300

            });

        }

        for(let b of enemyBullets){

            if(
                b.engineer &&
                b.spread
            ){

                if(b.delay>0){

                    b.delay--;

                }else if(!b.fired){

                    let angle=
                        Math.atan2(
                            player.y-b.y,
                            player.x-b.x
                        );

                    for(let i=-3;i<=3;i++){

                        let a=
                            angle+i*0.12;

                        enemyBullets.push({

                            x:b.x,
                            y:b.y,

                            vx:Math.cos(a)*3,
                            vy:Math.sin(a)*3,

                            r:4

                        });

                    }

                    b.fired=true;

                }

            }

        }

    }


    // =================================================
    // PATTERN 4 - MOVING FACTORY
    // Máy di chuyển ngang rồi mới bắn
    // =================================================

    else if(cycle<1200){

        if(frame%55===0){

            enemyBullets.push({

                x:
                    Math.random()<
                    0.5 ?
                    -20 :
                    canvas.width+20,

                y:
                    100+
                    Math.random()*
                    (canvas.height-200),

                vx:
                    Math.random()<0.5 ?
                    1.8 :
                    -1.8,

                vy:0,

                r:9,

                engineer:true,
                delay:70,
                movingMachine:true

            });

        }

        for(let b of enemyBullets){

            if(
                b.engineer &&
                b.movingMachine
            ){

                b.x+=b.vx;

                if(b.delay>0){

                    b.delay--;

                }else if(!b.fired){

                    let angle=
                        Math.atan2(
                            player.y-b.y,
                            player.x-b.x
                        );

                    b.vx=Math.cos(angle)*3;
                    b.vy=Math.sin(angle)*3;

                    b.fired=true;

                }else{

                    b.x+=b.vx;
                    b.y+=b.vy;

                }

            }

        }

    }


    // =================================================
    // PATTERN 5 - ELECTRICITY
    // Điện
    // =================================================

    else if(cycle<1500){

        if(frame%30===0){

            let gap=Math.floor(Math.random()*8);

            for(let i=0;i<4;i++){

                if(i===gap || i===gap+1) continue;

                let x=50+i*100;

                for(let j=0;j<10;j++){

                    enemyBullets.push({

                        x:x,
                        y:-j*36,

                        vx:0,
                        vy:10,

                        r:6,
color:"yellow"

                    });

                }

            }

        }

    }


    // =================================================
    // PATTERN 6 - ORBITING DEVICES
    // Thiết bị quay quanh boss rồi phóng ra
    // =================================================

    else if(cycle<1800){

        if(frame%40===0){

            let angle=
                frame*0.05;

            enemyBullets.push({

                x:
                    boss.x+
                    Math.cos(angle)*120,

                y:
                    boss.y+
                    Math.sin(angle)*120,

                vx:0,
                vy:0,

                r:9,

                engineer:true,
                delay:30

            });

        }

        for(let b of enemyBullets){

            if(b.engineer){

                if(b.delay>0){

                    b.delay--;

                }else if(!b.fired){

                    let angle=
                        Math.atan2(
                            player.y-b.y,
                            player.x-b.x
                        );

                    b.vx=Math.cos(angle)*3;
                    b.vy=Math.sin(angle)*3;

                    b.fired=true;

                }else{

                    b.x+=b.vx;
                    b.y+=b.vy;

                }

            }

        }

    }


    // =================================================
    // PATTERN 7 - FOUR CORNER FACTORY
    // 4 máy ở góc, mỗi máy bắn một chùm
    // =================================================

    else if(cycle<2100){

        if(frame%90===0){

            let corners=[

                [30,30],
                [canvas.width-30,30],
                [30,canvas.height-30],
                [canvas.width-30,canvas.height-30]

            ];

            for(let p of corners){

                enemyBullets.push({

                    x:p[0],
                    y:p[1],

                    vx:0,
                    vy:0,

                    r:10,

                    engineer:true,
                    delay:35,
                    spread:5,
life:300

                });

            }

        }

        for(let b of enemyBullets){

            if(
                b.engineer &&
                b.spread
            ){

                if(b.delay>0){

                    b.delay--;

                }else if(!b.fired){

                    let angle=
                        Math.atan2(
                            player.y-b.y,
                            player.x-b.x
                        );

                    for(let i=-2;i<=2;i++){

                        let a=
                            angle+i*0.18;

                        enemyBullets.push({

                            x:b.x,
                            y:b.y,

                            vx:Math.cos(a)*2.8,
                            vy:Math.sin(a)*2.8,

                            r:4

                        });

                    }

                    b.fired=true;

                }

            }

        }

    }


    // =================================================
    // PATTERN 8 - TRACKING DEVICES
    // Máy xuất hiện xung quanh player nhưng không bắn ngay
    // =================================================

    else if(cycle<2400){

        if(frame%65===0){

            let angle=
                Math.random()*Math.PI*2;

            let radius=180;

            enemyBullets.push({

                x:
                    player.x+
                    Math.cos(angle)*radius,

                y:
                    player.y+
                    Math.sin(angle)*radius,

                vx:0,
                vy:0,

                r:9,

                engineer:true,
                delay:60

            });

        }

        for(let b of enemyBullets){

            if(b.engineer){

                if(b.delay>0){

                    b.delay--;

                }else if(!b.fired){

                    let angle=
                        Math.atan2(
                            player.y-b.y,
                            player.x-b.x
                        );

                    b.vx=Math.cos(angle)*3.2;
                    b.vy=Math.sin(angle)*3.2;

                    b.fired=true;

                }else{

                    b.x+=b.vx;
                    b.y+=b.vy;

                }

            }

        }

    }


    // =================================================
    // PATTERN 9 - CHAIN REACTION
    // Máy này kích hoạt máy khác
    // =================================================

    else if(cycle<2700){

        if(frame%80===0){

            enemyBullets.push({

                x:
                    Math.random()*canvas.width,

                y:
                    Math.random()*
                    (canvas.height-100),

                vx:0,
                vy:0,

                r:10,

                engineer:true,

                delay:40,

                chain:true,
life:300

            });

        }

        for(let b of enemyBullets){

            if(
                b.engineer &&
                b.chain
            ){

                if(b.delay>0){

                    b.delay--;

                }else if(!b.fired){

                    let angle=
                        Math.atan2(
                            player.y-b.y,
                            player.x-b.x
                        );

                    for(let i=0;i<5;i++){

                        let a=
                            angle+
                            i*Math.PI*2/5;

                        enemyBullets.push({

                            x:b.x,
                            y:b.y,

                            vx:Math.cos(a)*2.5,
                            vy:Math.sin(a)*2.5,

                            r:4

                        });

                    }

                    b.fired=true;

                }

            }

        }

    }


    // =================================================
    // PATTERN 10 - ENGINEER'S MASTER PLAN
    // =================================================

    else{

        if(frame%120===0){

            for(let i=0;i<8;i++){

                let angle=
                    i*Math.PI*2/8;

                let radius=220;

                enemyBullets.push({

                    x:
                        boss.x+
                        Math.cos(angle)*radius,

                    y:
                        boss.y+
                        Math.sin(angle)*radius,

                    vx:0,
                    vy:0,

                    r:10,

                    engineer:true,

                    delay:80,

                    chain:true,
life:300
                });

            }

        }

        for(let b of enemyBullets){

            if(
                b.engineer &&
                b.chain
            ){

                if(b.delay>0){

                    b.delay--;

                }else if(!b.fired){

                    let angle=
                        Math.atan2(
                            player.y-b.y,
                            player.x-b.x
                        );

                    for(let i=-1;i<=1;i++){

                        let a=
                            angle+
                            i*0.15;

                        enemyBullets.push({

                            x:b.x,
                            y:b.y,

                            vx:
                                Math.cos(a)*3.2,

                            vy:
                                Math.sin(a)*3.2,

                            r:5

                        });

                    }

                    b.fired=true;

                }

            }

        }

    }

}

else if(stage===46){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?600:300);

if(cycle<300){

    if(cycle%30===0){

        let angle=Math.random()*Math.PI*2;

        for(let i=0;i<8;i++){

            let a=angle+i*Math.PI*2/8;

            enemyBullets.push({
                x:boss.x,
                y:boss.y,
                vx:Math.cos(a)*1.5,
                vy:Math.sin(a)*1.5,
                r:5
            });

        }

}

}
else{

        if(frame%35===0){

            let base=Math.atan2(
                player.y-helpBoss.y,
                player.x-helpBoss.x
            );

            for(let i=-2;i<=2;i++){

                let a=base+i*0.16;

                enemyBullets.push({
                    x:helpBoss.x,
                    y:helpBoss.y,
                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,
                    r:5
                });

            }

        }

        if(frame%100===0){

            enemyBullets.push({

                x:Math.random()*canvas.width,
                y:-100,

                    vx:0,
                    vy:2,

                    r:50,

                    shot:50,

shotDelay:50

            });

        }

    for(let b of enemyBullets){

            b.shot--;

            if(b.shot<=0){

    for(let i=0;i<8;i++){

        let a=i*Math.PI*2/8;

        enemyBullets.push({

            x:b.x,
            y:b.y,

            vx:
                Math.cos(a)*2,

            vy:
                Math.sin(a)*2,

            r:8

        });

    }

                b.shot=
                    b.shotDelay;

            }

        }

}

}
else if(stage===47){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){

        if(frame%35===0){

            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );

            for(let i=-4;i<=4;i++){

                let a=base+i*0.12;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*3.8,
                    vy:Math.sin(a)*3.8,

                    r:5

                });

            }

        }

}
    else if(cycle<600){

        if(frame%50===0){

            for(let i=0;i<4;i++){

                enemyBullets.push({

                    x:
                        80+
                        i*(canvas.width-160)/3,

                    y:
                        80,

                    vx:0,
                    vy:0,

                    r:10,

                    shot:true,
life:50
                });

            }

        }

        for(let b of enemyBullets){

            if(b.shot){

if(!b.fired){

                    let angle=
                        Math.atan2(
                            player.y-b.y,
                            player.x-b.x
                        );

                    for(let i=-1;i<=1;i++){

                        let a=
                            angle+
                            i*0.15;

                        enemyBullets.push({

                            x:b.x,
                            y:b.y,

                            vx:
                                Math.cos(a)*3.2,

                            vy:
                                Math.sin(a)*3.2,

                            r:5

                        });

                    }

                    b.fired=true;

                }

            }

        }

    }

    else{

    if(frame%3===0){

        let spin = frame * 0.1;

        for(let t=0;t<1;t++){

            let a = spin + t*Math.PI/2;

            for(let i=0;i<8;i++){

                enemyBullets.push({

                    x:boss.x + Math.cos(a)*i*7.5,
                    y:boss.y + Math.sin(a)*i*7.5,

                    vx:Math.cos(a)*6,
                    vy:Math.sin(a)*6,

                    r:5

                });

            }

        }

    }

    }

}
else if(stage===48){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){

        if(frame%20===0){

            let base=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

            for(let i=-4;i<=4;i++){

                let a=
                    base+
                    i*0.13;

                let speed=
                    3.2+
                    Math.abs(i)*0.25;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*speed,
                    vy:Math.sin(a)*speed,

                    r:7

                });

            }

        }

    }

    else if(cycle<600){

        if(frame%10===0){

            let x=Math.random()*canvas.width;

            enemyBullets.push({

                x:x,
                y:-10,

                vx:0,
                vy:2+Math.random()*2,

                r:Math.random() < 0.5 ? 3 : 5,

            });

            enemyBullets.push({

                x:x,
                y:-10,

                vx:(Math.random()-0.5)*3,
                vy:2+Math.random()*2,

                r:Math.random() < 0.5 ? 3 : 5,

        });

        }

    }

    else{

if(frame%50===0){

    let spin=frame*0.35;

    for(let i=0;i<20;i++){

        let a=
            spin+
            i*Math.PI*2/20;

        enemyBullets.push({

            x:boss.x,
            y:boss.y,

            vx:Math.cos(a)*3.5,
            vy:Math.sin(a)*3.5,

            r:10

        });

    }

}

        if(frame%35===0){

            let base=Math.PI/-2;

            for(let i=-1.5;i<=1.5;i++){

                let a=
                    base+
                    i*0.75;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:
                        Math.cos(a)*4,

                    vy:
                        Math.sin(a)*4,

                    r:5,

                    reflectAdvanced:1

                });

            }

        }

}

}

else if(stage===49){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){

    if(frame%100===0){

        let spin=frame*0.08;

        for(let i=0;i<14;i++){

            let a=spin+i*Math.PI*2/14;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(a)*0.5,
                vy:Math.sin(a)*0.5,

                spiral1:true,
reflect:1,
                r:10,
shot:300

            });

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:-Math.cos(a)*0.5,
                vy:-Math.sin(a)*0.5,

                spiral2:true,
reflect:1,
                r:10,
shot:300

            });

        }

    }

    for(let b of enemyBullets){
if(b.shot>0){
b.shot--;
        if(b.spiral1){

            let ang=Math.atan2(b.vy,b.vx)+0.03;
            let sp=Math.hypot(b.vx,b.vy)+0.005;

            b.vx=Math.cos(ang)*sp;
            b.vy=Math.sin(ang)*sp;

        }

        if(b.spiral2){

            let ang=Math.atan2(b.vy,b.vx)-0.03;
            let sp=Math.hypot(b.vx,b.vy)+0.005;

            b.vx=Math.cos(ang)*sp;
            b.vy=Math.sin(ang)*sp;

        }
}
if(b.shot<=0){
delete b.spiral1;
delete b.spiral2;
}
    }

    }

    else if(cycle<600){
if(cycle<500){
        if(frame%45===0){

            let cx=
                80+
                Math.random()*
                (canvas.width-160);

            let cy=-20;

            for(let i=0;i<12;i++){

                let a=
                    i*Math.PI*2/12;

                let radius=
                    25+
                    (i%3)*18;

                enemyBullets.push({

                    x:
                        cx+
                        Math.cos(a)*radius,

                    y:
                        cy+
                        Math.sin(a)*radius,

                    vx:
                        Math.cos(a)*0.7,

                    vy:
                        2.5+
                        Math.sin(a)*0.8,

                    r:
                        7+
                        (i%3)*2,

                    stone:true,

                    stoneAngle:a,

                    stoneTurn:
                        i%2===0
                        ?0.035
                        :-0.035,

fast:true

                });

            }

        }
}
        for(let b of enemyBullets){

            if(b.stone){

                b.stoneAngle+=b.stoneTurn;

                b.vx+=
                    Math.cos(b.stoneAngle)*0.008;

                b.vy+=
                    Math.sin(b.stoneAngle)*0.008;

            }

        }

    }

    else{

if(frame%100===0){

    let spin=frame*0.35;

    for(let i=0;i<20;i++){

        let a=
            spin+
            i*Math.PI*2/20;

        enemyBullets.push({

            x:boss.x,
            y:boss.y,

            vx:
                Math.cos(a)*4,

            vy:
                Math.sin(a)*4,

            gravity:0.03,

            r:20,

            reflectND:Infinity

        });

    }

}

    }

}

else if(stage===50){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?990:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

if(cycle<300){
    if(skillTimer===0){
    if(dualBoss.x<canvas.width+100){
        dualBoss.x+=4;
    }

    boss.x+=(200-boss.x)*0.025;
    boss.y+=(100-boss.y)*0.025;

    if(Math.abs(boss.x-200)<1){
        boss.x=200;
    }

    if(Math.abs(boss.y-100)<1){
        boss.y=100;
    }
}
    if(cycle%25===0){

        for(let i=0;i<18;i++){

            let a=Math.PI*2*i/18+frame*0.025;

            enemyBullets.push({
                x:boss.x,
                y:boss.y,
                vx:Math.cos(a)*2,
                vy:Math.sin(a)*2,
                r:5
            });

        }

    }

}
else if(cycle<600){
    if(skillTimer===0){
        boss.x+=
            (70-boss.x)*0.025;

        boss.y+=
            (100-boss.y)*0.025;

        dualBoss.x+=
            (canvas.width-70-dualBoss.x)*0.025;

        dualBoss.y+=
            (100-dualBoss.y)*0.025;

        if(Math.abs(boss.x-70)<1){
            boss.x=70;
        }

        if(Math.abs(boss.y-100)<1){
            boss.y=100;
        }

        if(Math.abs(dualBoss.x-(canvas.width-70))<1){
            dualBoss.x=canvas.width-70;
        }

        if(Math.abs(dualBoss.y-100)<1){
            dualBoss.y=100;
        }
}
    if(cycle%15===0){

        for(let i=0;i<32;i++){

            let a=Math.PI*2*i/32-frame*0.35;

            enemyBullets.push({
                x:dualBoss.x,
                y:dualBoss.y,
                vx:Math.cos(a)*3,
                vy:Math.sin(a)*3,
                r:5
            });

        }

        for(let i=0;i<5;i++){

            let x=canvas.width/2+(i-8)*30;

            enemyBullets.push({
                x:x,
                y:-10,
                vx:(player.x-x)*0.0025,
                vy:3,
                r:5
            });

        }

    }

}
else{
if(cycle<750){
    if(skillTimer===0){
if(boss.x>-canvas.width-100){
    boss.x-=4;
}

        dualBoss.x+=
            (200-dualBoss.x)*0.025;

        dualBoss.y+=
            (100-dualBoss.y)*0.025;

        if(Math.abs(dualBoss.x-200)<1){
            dualBoss.x=200;
        }

        if(Math.abs(dualBoss.y-100)<1){
            dualBoss.y=100;
        }
}
    if(cycle%45===0){

        for(let i=0;i<7;i++){

            let x=canvas.width/2+(i-3)*45;

            enemyBullets.push({
                x:x,
                y:-10,
                vx:0,
                vy:1.5,
                r:5
            });

        }

    }

    if(cycle%40===0){

        for(let i=0;i<4;i++){

            let x=canvas.width/2+(i-5)*35;

            enemyBullets.push({
                x:x,
                y:-10,
                vx:(player.x-x)*0.002,
                vy:2,
                r:5
            });

        }

        for(let i=0;i<7;i++){

            let a=Math.PI*2*i/7-frame*0.02;

            enemyBullets.push({
                x:boss.x,
                y:boss.y,
                vx:Math.cos(a)*2.5,
                vy:Math.sin(a)*2.5,
                r:6
            });

        }

    }
}
if(cycle>=750){
    if(skillTimer===0){
        boss.x+=
            (70-boss.x)*0.025;

        boss.y+=
            (100-boss.y)*0.025;

        dualBoss.x+=
            (canvas.width-70-dualBoss.x)*0.025;

        dualBoss.y+=
            (100-dualBoss.y)*0.025;

        if(Math.abs(boss.x-70)<1){
            boss.x=70;
        }

        if(Math.abs(boss.y-100)<1){
            boss.y=100;
        }

        if(Math.abs(dualBoss.x-(canvas.width-70))<1){
            dualBoss.x=canvas.width-70;
        }

        if(Math.abs(dualBoss.y-100)<1){
            dualBoss.y=100;
        }
}
        if(frame%80===0){

            let gap=
                70+
                Math.random()*
                (canvas.width-100);

            for(let i=0;i<30;i++){

                let x=
                    i*(canvas.width/29);

                if(
                    x<gap-35 ||
                    x>gap+35
                ){

                    enemyBullets.push({

                        x:x,
                        y:-10,

                        vx:0,
                        vy:3,

                        r:5

                    });

                }

            }

        }

}
}
}

else if(stage===51){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.2)?1500:boss.hp<=Math.floor(boss.maxHp*0.4)?1200:boss.hp<=Math.floor(boss.maxHp*0.6)?900:boss.hp<=Math.floor(boss.maxHp*0.8)?600:300);

if(cycle<300){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
    if(frame%15===0){

        let y=Math.random()*canvas.height;

        for(let i=0;i<40;i++){

            enemyBullets.push({
                x:-i*12,
                y:y,
                vx:5,
                vy:0,
                r:6
            });

        }

    }

}
else if(cycle<600){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
    if(frame%22===0){

        let x=Math.random()*canvas.width;

        for(let i=0;i<35;i++){

            enemyBullets.push({
                x:x,
                y:-i*14,
                vx:0,
                vy:7,
                r:6
            });

        }

    }

}
else if(cycle<900){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
    if(boss.y>=100){
        if(frame%70===0){

            let gap=
                100+
                Math.random()*
                (canvas.width-100);

            for(let i=0;i<30;i++){

                let x=
                    i*(canvas.width/29);

                if(
                    x<gap-50 ||
                    x>gap+50
                ){

                    enemyBullets.push({

                        x:x,
                        y:-10,

                        vx:0,
                        vy:3,

                        r:5

                    });

                }

            }

        }
}
}
else if(cycle<1200){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
    if(frame%10===0){

        let side=
            Math.floor(Math.random()*4);

        let x,y;

        if(side===0){

            x=-10;
            y=Math.random()*canvas.height;

        }
        else if(side===1){

            x=canvas.width+10;
            y=Math.random()*canvas.height;

        }
        else if(side===2){

            x=Math.random()*canvas.width;
            y=-10;

        }
        else{

            x=Math.random()*canvas.width;
            y=canvas.height+10;

        }

        let base=
            Math.atan2(
                canvas.height/2-y,
                canvas.width/2-x
            );


        enemyBullets.push({

            x:x,
            y:y,

            vx:
                Math.cos(base)*4,

            vy:
                Math.sin(base)*4,

            r:5

        });

    }
    }
else{
    if(boss.y>=100 && skillTimer===0 && cycle>=1200){
            boss.x=canvas.width/2;
            boss.y=canvas.height/2;
        }
if(frame%90===0){
    for(let i=0;i<60;i++){
        let x,y;

        if(i<10){
            x=boss.x-100+i*(200/9);
            y=boss.y-200;
        }else if(i<20){
            x=boss.x-100+(i-10)*(200/9);
            y=boss.y+200;
        }else if(i<40){
            x=boss.x-100;
            y=boss.y-200+(i-20)*(400/19);
        }else{
            x=boss.x+100;
            y=boss.y-200+(i-40)*(400/19);
        }

        enemyBullets.push({
            x:Math.max(7,Math.min(393,x)),
            y:Math.max(7,Math.min(593,y)),
            vx:0,
            vy:0,
            r:7,
            pictureDelay:60,
            scatterDelay:180
        });
    }
}
}
}
else if(stage===51.5){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?600:300);

if(cycle<300){

    if(cycle%45===0){

        for(let i=0;i<7;i++){

            let x=canvas.width/2+(i-3)*45;

            enemyBullets.push({
                x:x,
                y:-10,
                vx:0,
                vy:1.5,
                r:5
            });

        }

    }

}
else{

    if(cycle%40===0){

        for(let i=0;i<4;i++){

            let x=canvas.width/2+(i-5)*35;

            enemyBullets.push({
                x:x,
                y:-10,
                vx:(player.x-x)*0.002,
                vy:2,
                r:5
            });

        }

        for(let i=0;i<7;i++){

            let a=Math.PI*2*i/7-frame*0.02;

            enemyBullets.push({
                x:boss.x,
                y:boss.y,
                vx:Math.cos(a)*2.5,
                vy:Math.sin(a)*2.5,
                r:6
            });

        }

    }

}

}
else if(stage===52){
let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.1)?3000:boss.hp<=Math.floor(boss.maxHp*0.2)?2700:boss.hp<=Math.floor(boss.maxHp*0.3)?2400:boss.hp<=Math.floor(boss.maxHp*0.4)?2100:boss.hp<=Math.floor(boss.maxHp*0.5)?1800:boss.hp<=Math.floor(boss.maxHp*0.6)?1500:boss.hp<=Math.floor(boss.maxHp*0.7)?1200:boss.hp<=Math.floor(boss.maxHp*0.8)?900:boss.hp<=Math.floor(boss.maxHp*0.9)?600:300);

    if(cycle<300){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        if(frame%3===0){
            let angle=frame*0.13;
            for(let i=0;i<2;i++){
                let a=angle+i*Math.PI;
                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*(4+Math.sin(frame*0.05)),
                    vy:Math.sin(a)*(4+Math.sin(frame*0.05)),
                    r:6,
                    color:"lime"
                });
            }
        }
    }

    else if(cycle<600){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        if(frame%22===0){

            let x=
                Math.random()*
                canvas.width;

            for(let i=0;i<35;i++){

                enemyBullets.push({

                    x:x,
                    y:-i*14,

                    vx:0,
                    vy:7,

                    r:6

                });

            }

        }
    }

    else if(cycle<900){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        if(frame%30===0){

            for(let i=0;i<35;i++){

                enemyBullets.push({

                    x:-i*13,
                    y:-i*13,

                    vx:5,
                    vy:5,

                    r:6

                });

                enemyBullets.push({

                    x:canvas.width+i*13,
                    y:-i*13,

                    vx:-5,
                    vy:5,

                    r:6

                });

            }

        }

    }

    else if(cycle<1200){
    if(boss.y>=100 && skillTimer===0){
        boss.x=200;
        boss.y=100;
}
        if(frame%80===0){
            let y=Math.random()*canvas.height;
            for(let i=0;i<35;i++){
                enemyBullets.push({
                    x:-i*18,
                    y:y,
                    vx:4,
                    vy:0,
                    r:7,
                    swordPower:true,
                    color:"yellow"
                });
                enemyBullets.push({
                    x:canvas.width+i*18,
                    y:canvas.height-y,
                    vx:-4,
                    vy:0,
                    r:7,
                    swordPower:true,
                    color:"yellow"
                });
            }
        }
    }

    else if(cycle<1500){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
let local=cycle%80;

if(local===0){
    window.circleRotate=(Math.random()<0.5?-1:1)*(0.015+Math.random()*0.035);
    window.circleSpeed=2+Math.random()*4;
}

if(local<30){
    let angle=local*Math.PI*2/30+frame*window.circleRotate;

    enemyBullets.push({
        x:boss.x+Math.cos(angle)*65,
        y:boss.y+Math.sin(angle)*65,
        vx:0,vy:0,r:5,
        lifeCircle:true,
        circleAngle:angle,
        circleRotate:window.circleRotate,
        circleSpeed:window.circleSpeed,
        lifeStart:true
    });
}
        if(frame%75===0){
            for(let i=0;i<60;i++){
                let x,y;

                if(i<10){
                    x=boss.x-100+i*(200/9);
                    y=boss.y-200;
                }else if(i<20){
                    x=boss.x-100+(i-10)*(200/9);
                    y=boss.y+200;
                }else if(i<40){
                    x=boss.x-100;
                    y=boss.y-200+(i-20)*(400/19);
                }else{
                    x=boss.x+100;
                    y=boss.y-200+(i-40)*(400/19);
                }

                enemyBullets.push({
                    x:Math.max(7,Math.min(canvas.width-7,x)),
                    y:Math.max(7,Math.min(canvas.height-7,y)),
                    vx:0,
                    vy:0,
                    r:7,
                    pictureDelay:60,
                    scatterDelay:180
                });
            }
        }
    }

    else if(cycle<1800){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
    if(boss.y>=100){
        if(frame%70===0){

            let gap=
                100+
                Math.random()*
                (canvas.width-100);

            for(let i=0;i<30;i++){

                let x=
                    i*(canvas.width/29);

                if(
                    x<gap-50 ||
                    x>gap+50
                ){

                    enemyBullets.push({

                        x:x,
                        y:-10,

                        vx:0,
                        vy:3,

                        r:5

                    });

                }

            }

        }

    }
}
    else if(cycle<2100){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
if(frame%24===0){
for(let i=0;i<25;i++){
enemyBullets.push({
x:-i*20,
y:-i*20,
vx:5,
vy:5,
r:6
});
enemyBullets.push({
x:canvas.width+i*20,
y:-i*20,
vx:-5,
vy:5,
r:6
});  
}
}
    if(skillTimer===0){
        if(frame%60===0){

            for(let i=0;i<2;i++){

                enemies.push({

                    x:
                        Math.random()*
                        canvas.width,

                    y:-20,

                    w:20,
                    h:20,

                    vx:0,
                    vy:0,

                    speed:3,

                    hp:40,

                    shootTimer:0

                });

            }

        }
}
        for(let e of enemies){

            if(e.shootTimer===undefined)
                e.shootTimer=0;

            e.shootTimer++;

            if(e.shootTimer%30===0){

                let angle=
                    Math.PI/2;

                enemyBullets.push({

                    x:e.x,
                    y:e.y,

                    vx:
                        Math.cos(angle)*2,

                    vy:
                        Math.sin(angle)*2,

                    r:5

                });

            }

        }

    }

    else if(cycle<2400){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
    if(frame%15===0){

        let y=Math.random()*canvas.height;

        for(let i=0;i<40;i++){

            enemyBullets.push({
                x:-i*12,
                y:y,
                vx:5,
                vy:0,
                r:6
            });

        }

    }
    }

    else if(cycle<2700){
    if(boss.y>=100 && skillTimer===0 && cycle>=2400){
            boss.x=canvas.width/2;
            boss.y=canvas.height/2;
        }
    if(frame%80===0){
        for(let j=0;j<3;j++){
            setTimeout(()=>{
                let count=j===1?48:38;

                for(let i=0;i<count;i++){
                    let a=i*Math.PI*2/count;
                    enemyBullets.push({
                        x:boss.x,
                        y:boss.y,
                        vx:Math.cos(a)*4,
                        vy:Math.sin(a)*4,
                        r:6,
                        color:"red",
                        teleport:true
                    });
                }
            },j*200);
        }
    }
for(let b of enemyBullets){

    if(
        b.teleport &&
        b.y>=canvas.height
    ){

        b.y=0;
}
}
}
    else{
    if(boss.y>=100 && skillTimer===0 && cycle>=2700){
            boss.x=canvas.width/2;
            boss.y=canvas.height/2;
        }
    if(frame%140===0){
        for(let i=0;i<50;i++){
        let side=
            Math.floor(Math.random()*4);

        let x,y;

        if(side===0){

            x=-10;
            y=Math.random()*canvas.height;

        }
        else if(side===1){

            x=canvas.width+10;
            y=Math.random()*canvas.height;

        }
        else if(side===2){

            x=Math.random()*canvas.width;
            y=-10;

        }
        else{

            x=Math.random()*canvas.width;
            y=canvas.height+10;

        }

        let base=
            Math.atan2(
                canvas.height/2-y,
                canvas.width/2-x
            );


        enemyBullets.push({

            x:x,
            y:y,

            vx:
                Math.cos(base)*2,

            vy:
                Math.sin(base)*2,

            r:5

        });

    }
    }
}
}
else if(stage===53){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?600:300);

if(cycle<300){

    if(frame%15===0){

        let base=Math.atan2(
            player.y-boss.y,
            player.x-boss.x
        );

        for(let i=-2.5;i<=2.5;i++){

            let a=base+i*0.18;

            enemyBullets.push({
                x:boss.x-50,
                y:boss.y,

                vx:Math.cos(a)*6,
                vy:Math.sin(a)*6,

                r:6
            });

        }

        let base2=Math.atan2(
            player.y-boss.y,
            player.x-boss.x
        );

        for(let i=-2.5;i<=2.5;i++){

            let a=base2+i*0.18;

            enemyBullets.push({
                x:boss.x+50,
                y:boss.y,

                vx:Math.cos(a)*6,
                vy:Math.sin(a)*6,

                r:6
            });

        }

    }

}

    else{

    for (let i = bullets.length - 1; i >= 0; i--) {

        let b = bullets[i];

        if (
            Math.abs(b.x - boss.x) < 50 &&
            Math.abs(b.y - boss.y) < 50
        ) {

            let base = Math.atan2(-b.vy, -b.vx);

            for (let j = -1; j <= 1; j++) {

                let angle = base + j * 0.25;

                let speed = Math.hypot(b.vx, b.vy);

                enemyBullets.push({
                    x: b.x,
                    y: b.y,

                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,

                    r: 5
                });
            }

            bullets.splice(i, 1);
        }
    }
}

}
else if(stage===54){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.07)?4500:boss.hp<=Math.floor(boss.maxHp*0.14)?4200:boss.hp<=Math.floor(boss.maxHp*0.21)?3900:boss.hp<=Math.floor(boss.maxHp*0.28)?3600:boss.hp<=Math.floor(boss.maxHp*0.35)?3300:boss.hp<=Math.floor(boss.maxHp*0.42)?3000:boss.hp<=Math.floor(boss.maxHp*0.49)?2700:boss.hp<=Math.floor(boss.maxHp*0.56)?2400:boss.hp<=Math.floor(boss.maxHp*0.63)?2100:boss.hp<=Math.floor(boss.maxHp*0.7)?1800:boss.hp<=Math.floor(boss.maxHp*0.77)?1500:boss.hp<=Math.floor(boss.maxHp*0.84)?1200:boss.hp<=Math.floor(boss.maxHp*0.91)?900:boss.hp<=Math.floor(boss.maxHp*0.98)?600:300);

    if(cycle<300){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        boss.pattern10Shot=false;
        if(frame%8===0){

            let a=
                frame*0.04;

            let x=
                boss.x+
                Math.cos(a)*35;

            let y=
                boss.y+
                Math.sin(a)*35;

            let target=
                Math.atan2(
                    player.y-y,
                    player.x-x
                );

            enemyBullets.push({

                x:x,
                y:y,

                vx:Math.cos(target)*3,
                vy:Math.sin(target)*3,

                r:5,

                curve:
                    Math.sin(frame*0.03)*0.035

            });

        }


        for(let b of enemyBullets){

            if(b.curve){

                let a=
                    Math.atan2(b.vy,b.vx);

                let speed=
                    Math.hypot(b.vx,b.vy);

                a+=b.curve;

                b.vx=Math.cos(a)*speed;
                b.vy=Math.sin(a)*speed;

            }

        }

    }

    else if(cycle<600){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        boss.pattern10Shot=false;
        if(frame%35===0){

            let cx=
                canvas.width/2;

            let cy=
                canvas.height/2;

            for(let i=0;i<18;i++){

                let a=
                    i*Math.PI*2/18;

                let radius=180;

                enemyBullets.push({

                    x:
                        cx+
                        Math.cos(a)*radius,

                    y:
                        cy+
                        Math.sin(a)*radius,

                    vx:
                        -Math.cos(a)*2.5,

                    vy:
                        -Math.sin(a)*2.5,

                    r:6

                });

            }

        }

    }

else if(cycle<900){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        boss.pattern10Shot=false;
    if(boss.y>=100){
        if(frame%70===0){

            let gap=
                80+
                Math.random()*
                (canvas.width-100);

            for(let i=0;i<30;i++){

                let x=
                    i*(canvas.width/29);

                if(
                    x<gap-45 ||
                    x>gap+45
                ){

                    enemyBullets.push({

                        x:x,
                        y:-10,

                        vx:0,
                        vy:3,

                        r:5

                    });

                }

            }

        }

    }
}
    else if(cycle<1200){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        boss.pattern10Shot=false;
        if(frame%12===0){

            let base=frame*0.045;

            for(let i=0;i<3;i++){

                let a=
                    base+
                    i*Math.PI*2/3;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2.5,
                    vy:Math.sin(a)*2.5,

                    r:6,

                    curve:
                        i===0 ? 0.025 :
                        i===1 ? -0.025 :
                        0.018

                });

            }

        }

        for(let b of enemyBullets){

            if(b.curve){

                let a=
                    Math.atan2(b.vy,b.vx);

                let speed=
                    Math.hypot(b.vx,b.vy);

                a+=b.curve;

                b.vx=Math.cos(a)*speed;
                b.vy=Math.sin(a)*speed;

            }

        }

    }

    else if(cycle<1500){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        boss.pattern10Shot=false;
    if(frame%10===0){

        let side=
            Math.floor(Math.random()*4);

        let x,y;

        if(side===0){

            x=-10;
            y=Math.random()*canvas.height;

        }
        else if(side===1){

            x=canvas.width+10;
            y=Math.random()*canvas.height;

        }
        else if(side===2){

            x=Math.random()*canvas.width;
            y=-10;

        }
        else{

            x=Math.random()*canvas.width;
            y=canvas.height+10;

        }

        let base=
            Math.atan2(
                canvas.height/2-y,
                canvas.width/2-x
            );


        enemyBullets.push({

            x:x,
            y:y,

            vx:
                Math.cos(base)*4,

            vy:
                Math.sin(base)*4,

            r:5

        });

    }

}

else if(cycle<1800){
        boss.pattern10Shot=false;
    if(boss.y>=100 && skillTimer===0){
    if(cycle>=1500){

        boss.x=canvas.width/2;
        boss.y=canvas.height/2;

    }

    if(frame%30===0){

        for(let i=0;i<48;i++){

            let a=
                i*Math.PI*2/48;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:
                    Math.cos(a)*2.5,

                vy:
                    Math.sin(a)*2.5,

                r:5

            });

        }

    }

}

    }

    else if(cycle<2100){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        boss.pattern10Shot=false;

        if(frame%5===0){

            let a=frame*0.075;

            enemyBullets.push({
                x:boss.x+Math.cos(a)*65,
                y:boss.y+Math.sin(a)*65,
                vx:Math.cos(a+Math.PI/2)*3,
                vy:Math.sin(a+Math.PI/2)*3,
                r:7
            });

            enemyBullets.push({
                x:boss.x+Math.cos(a+Math.PI)*65,
                y:boss.y+Math.sin(a+Math.PI)*65,
                vx:Math.cos(a-Math.PI/2)*3,
                vy:Math.sin(a-Math.PI/2)*3,
                r:7
            });

        }

        if(frame%30===0){

            let base=
                Math.random()*Math.PI*2;

            for(let i=0;i<8;i++){

                let a=
                    base+
                    i*Math.PI*2/8;

                let radius=150;

                enemyBullets.push({

                    x:
                        player.x+
                        Math.cos(a)*radius,

                    y:
                        player.y+
                        Math.sin(a)*radius,

                    vx:
                        -Math.sin(a)*1.8,

                    vy:
                        Math.cos(a)*1.8,

                    r:6,

                follow:true

                });

            }

        }

        for(let b of enemyBullets){

            if(b.follow===true){

                let angle=
                    Math.atan2(
                        player.y-b.y,
                        player.x-b.x
                    );

                b.vx+=
                    Math.cos(angle)*0.025;

                b.vy+=
                    Math.sin(angle)*0.025;

                let speed=
                    Math.hypot(
                        b.vx,
                        b.vy
                    );

                if(speed>2.8){

                    b.vx=
                        b.vx/speed*2.8;

                    b.vy=
                        b.vy/speed*2.8;

                }

            }

        }

    }

    else if(cycle<2400){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        boss.pattern10Shot=false;
        if(frame%35===0){

            let side=
                Math.floor(Math.random()*4);

            let x,y;

            if(side===0){

                x=-15;
                y=Math.random()*canvas.height;

            }
            else if(side===1){

                x=canvas.width+15;
                y=Math.random()*canvas.height;

            }
            else if(side===2){

                x=Math.random()*canvas.width;
                y=-15;

            }
            else{

                x=Math.random()*canvas.width;
                y=canvas.height+15;

            }

            let base=
                Math.atan2(
                    player.y-y,
                    player.x-x
                );

            for(let i=-2;i<=2;i++){

                let a=
                    base+i*0.10;

                enemyBullets.push({

                    x:x,
                    y:y,

                    vx:Math.cos(a)*3.5,
                    vy:Math.sin(a)*3.5,

                    r:5

                });

            }

        }

    }

    else if(cycle<2700){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        boss.pattern10Shot=false;

            let gap=
                100+
                Math.random()*
                (canvas.width-200);

        if(frame%25===0){

            for(let i=0;i<25;i++){

                let y=
                    i*(canvas.height/24);

                if(
                    y<canvas.height/2-55 ||
                    y>canvas.height/2+55
                ){

                    enemyBullets.push({

                        x:-10,

                        y:y,

                        vx:3.2,

                        vy:0,

                        r:5

                    });

                }

            }

}

        if(frame%70===0){

            for(let i=0;i<25;i++){

                let x=
                    i*(canvas.width/24);

                if(
                    x<gap-45 ||
                    x>gap+45
                ){

                    enemyBullets.push({

                        x:x,

                        y:-10,

                        vx:0,

                        vy:3.2,

                        r:5

                    });

                }

            }

        }

    }

    else if(cycle<3000){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        boss.pattern10Shot=false;

if(frame%1===0){
    let side=Math.floor(Math.random()*3);
    let x,y;

    if(side===0){
        x=Math.random()*canvas.width;
        y=0;
    }
    else if(side===1){
        x=0;
        y=Math.random()*canvas.height;
    }
    else{
        x=canvas.width;
        y=Math.random()*canvas.height;
    }

    let a=Math.atan2(canvas.height-y,200-x);

    enemyBullets.push({
        x:x,
        y:y,
        vx:Math.cos(a)*3.5,
        vy:Math.sin(a)*3.5,
        r:5
    });
}

    }

    else if(cycle<3300){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        boss.pattern10Shot=false;

        if(frame%5===0){

            let a=
                frame*0.12;

            for(let i=0;i<2;i++){

                let angle=
                    a+
                    i*Math.PI;

                enemyBullets.push({

                    x:
                        boss.x+
                        Math.cos(angle)*10,

                    y:
                        boss.y+
                        Math.sin(angle)*10,

                    vx:
                        Math.cos(angle)*3.2,

                    vy:
                        Math.sin(angle)*3.2,

                    r:5

                });

            }

        }

    }

    else if(cycle<3600){
    if(boss.y>=100 && skillTimer===0){
    if(cycle===3300){

        boss.x=canvas.width/2;
        boss.y=canvas.height/2;

    }
}
if(frame%5===0){

    let x=
        Math.random()*
        canvas.width;

    let targetY=canvas.height;

    let a=
        Math.atan2(
            targetY-boss.y,
            x-boss.x
        );

    enemyBullets.push({

        x:boss.x,
        y:boss.y,

        vx:Math.cos(a)*2.5,
        vy:Math.sin(a)*2.5,

        r:5,

        teleport:true

    });

}


for(let b of enemyBullets){

    if(
        b.teleport &&
        b.y>=canvas.height
    ){

        b.y=0;

    }

}

}

    else if(cycle<3900){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        boss.pattern10Shot=false;
    if(frame%70===0){

        for(let i=0;i<4;i++){

            let angle=
                i*Math.PI*2/4;

            enemyBullets.push({

                x:
                    boss.x+
                    Math.cos(angle)*20,

                y:
                    boss.y+
                    Math.sin(angle)*20,

                vx:
                    Math.cos(angle)*2.2,

                vy:
                    Math.sin(angle)*2.2,

                r:18,

                big:true,

                orbitAngle:angle,

                orbitSpeed:0.01,

                splitTimer:5,
                splitDelay:5

            });

        }

    }

    for(let b of enemyBullets){

        if(b.big){

            b.orbitAngle+=b.orbitSpeed;

            b.vx+=
                Math.cos(b.orbitAngle)*
                0.08;

            b.vy+=
                Math.sin(b.orbitAngle)*
                0.08;

            let sp=
                Math.hypot(b.vx,b.vy);

            if(sp>2.2){

                b.vx*=
                    2.2/sp;

                b.vy*=
                    2.2/sp;

            }

            b.x+=b.vx;
            b.y+=b.vy;

            b.splitTimer--;

            if(b.splitTimer<=0){

                enemyBullets.push({

                    x:b.x,
                    y:b.y,

                    vx:
                        -Math.cos(b.orbitAngle)*
                        2.8,

                    vy:
                        -Math.sin(b.orbitAngle)*
                        2.8,

                    r:4

                });

                b.splitTimer=
                    b.splitDelay;

            }

        }

    }

}

else if(cycle<4200){
    if(boss.y>=100 && skillTimer===0){

        boss.x=200;
        boss.y=100;

}
        boss.pattern10Shot=false;
    let stopCycle=frame%300;

    let timeStopped=
        stopCycle>=60 &&
        stopCycle<120;


    // Lưu speed trước khi Time Stop
    if(
        timeStopped &&
        !player.savedSpeed
    ){

        player.savedSpeed=player.speed;

    }


    // Player đứng yên
    if(timeStopped){

        player.speed=0;

    }else{

        // Khôi phục speed cũ
        if(player.savedSpeed!==undefined){

            player.speed=player.savedSpeed;

            delete player.savedSpeed;

        }

    }

    if(frame%15===0){

        let baseAngle=frame*1.35;

        for(let i=0;i<30;i++){

            let angle=
                baseAngle+
                i*Math.PI*2/30;

            enemyBullets.push({

                x:boss.x,
                y:boss.y,

                vx:Math.cos(angle)*2,
                vy:Math.sin(angle)*2,

                r:5,
fast:true
            });

        }

    }

    if(!timeStopped){

        for(let b of enemyBullets){
if(b.fast){
            b.x+=b.vx;
            b.y+=b.vy;
}
        }

    }

}

    else{
    if(boss.y>=100 && skillTimer===0){
    if(cycle===4200){

        boss.x=canvas.width/2;
        boss.y=canvas.height/2;

    }

    if(
        cycle>=4200 &&
        !boss.pattern10Shot
    ){

        boss.pattern10Shot=true;

        let baseAngle=
            Math.random()*Math.PI*2;

        for(let i=0;i<50;i++){

            let angle=
                baseAngle+
                i*Math.PI*2/50;

            // Ngẫu nhiên lệch trái hoặc phải
            angle+=
                (Math.random()<0.5 ? -1 : 1) *
                (Math.PI/10);

            for(let j=0;j<10;j++){

                let speed=
                    0.5+
                    j*0.35;

                let speed2=
                    2+
                    j*0.35;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:
                        Math.cos(angle)*speed,

                    vy:
                        Math.sin(angle)*speed2,

                    r:4,

                    reverseTimer:120

                });

            }

        }

    }

    for(let b of enemyBullets){

        if(
            b.reverseTimer!==undefined
        ){

            b.reverseTimer--;

            if(b.reverseTimer<=0){

                b.vx=-b.vx;
                b.vy=-b.vy;

                b.reverseTimer=Infinity;

            }

        }

    }

    }
}

}

else if(stage===55){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?600:300);

    if(cycle<300){

        if(frame%45===0){

            for(let i=0;i<16;i++){

                let a=i*Math.PI*2/16;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*2.5,
                    vy:Math.sin(a)*2.5,
                    r:6
                });

            }

        }

    }

    else{

        if(frame%35===0){

            let base=Math.PI/2;

            for(let i=-1;i<=1;i++){

                let a=
                    base+
                    i*0.25;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:
                        Math.cos(a)*2.2,

                    vy:
                        Math.sin(a)*2.2,

                    r:5

                });

            }
        }

    }

}

else if(stage===56){

    let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){
    boss.invulnerable=false;
        if(frame%50===0){

            let x=Math.random()*canvas.width;

            for(let i=0;i<5;i++){

                enemyBullets.push({
                    x:x+(i-6)*8,
                    y:boss.y,
                    vx:(i-2)*0.12,
                    vy:2.5,
                    r:6,
                    color:"#25203d"
                });

            }

        }

    }

    else if(cycle<600){
    boss.invulnerable=false;
        if(frame%20===0){

            let base=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

            for(let i=-4;i<=4;i++){
        if(i===0) continue;
                let a=
                    base+
                    i*0.13;

                let speed=
                    3.2+
                    Math.abs(i)*0.25;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*speed,
                    vy:Math.sin(a)*speed,

                    r:7,
                    color:"#25203d"

                });

            }

        }

    }

    else{
    boss.invulnerable=true;
            if(frame%20===0){

                for(let i=0;i<6;i++){

                    let a=i*Math.PI*2/6;

                    enemyBullets.push({
                        x:boss.x,
                        y:boss.y,
                        vx:Math.cos(a)*2.5,
                        vy:Math.sin(a)*2.5,
                        r:5,
color:"#25203d"
                    });

                }

            }

    }

}

else if(stage===57){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){

        if(frame%20===0){

            let base=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

            for(let i=-4;i<=4;i++){

                let a=
                    base+
                    i*0.13;

                let speed=
                    3.2+
                    Math.abs(i)*0.25;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*speed,
                    vy:Math.sin(a)*speed,

                    r:7,
                    color:"red"

                });

            }

        }

    }

    else if(cycle<600){

        if(frame%45===0){

            let side=frame%90===0?0:canvas.width;

            for(let i=0;i<13;i++){

                enemyBullets.push({
                    x:side,
                    y:canvas.height-i*35,
                    vx:side===0?3.5:-3.5,
                    vy:-1.5,
                    r:6
                });

            }

        }

        if(frame%45===0){

            let side=frame%90===0?canvas.width:0;

            for(let i=0;i<13;i++){

                enemyBullets.push({
                    x:side,
                    y:i*35,
                    vx:side===0?3.5:-3.5,
                    vy:1.5,
                    r:6
                });

            }

        }

    }

    else{

        if(frame%35===0){

            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );

            for(let i=-2;i<=2;i++){

                let a=base+i*0.16;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,
                    r:5,
reflect:1
                });

            }

        }

    }

}

else if(stage===58){

    let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){
        if(frame%25===0){
            for(let i=0;i<12;i++){
                let a=
                    i*Math.PI*2/12+
                    frame*1.35;
                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*2,
                    vy:Math.sin(a)*2,
                    r:5
                });
            }
        }
    }

    else if(cycle<600){
        if(frame%45===0){

            let gap=Math.floor(Math.random()*8);

            for(let i=0;i<8;i++){

                if(i===gap) continue;

                enemyBullets.push({

                    x:25+i*50,
                    y:620,

                    vx:0,
                    vy:-4.5,

                    r:7,
                    color:"brown"

                });

            }

        }
}
    else{

        if(frame%100===0){

            for(let i=-3;i<=3;i++){

                let angle=Math.PI/2+i*0.15;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(angle)*5,
                    vy:Math.sin(angle)*5,
                    r:7,
                    reflectAb:2,
                    waveId:frame,
                    bulletIdx:i
                });

            }

        }

    }

}

else if(stage===59){

    let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.3)?900:boss.hp<=Math.floor(boss.maxHp*0.6)?600:300);

    if(cycle<300){
        if(frame%25===0){
            for(let i=0;i<12;i++){
                let a=
                    i*Math.PI*2/12+
                    frame*1.35;
                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*2,
                    vy:Math.sin(a)*2,
                    r:5,
                    curse:true,
curseTimer:60
                });
            }
        }
for(let b of enemyBullets){
    if(b.curse){
        b.curseTimer--;

        if(b.curseTimer<=0){
            b.curseTimer=60;

            let speed=Math.hypot(b.vx,b.vy);
            let newSpeed=Math.max(0.5,Math.min(6,speed+(Math.random()<0.5?1:-1)));

            if(speed>0){
                b.vx=b.vx/speed*newSpeed;
                b.vy=b.vy/speed*newSpeed;
            }
        }
    }
}
    }

    else if(cycle<600){

        if(frame%55===0){

            let angle=Math.atan2(player.y-boss.y,player.x-boss.x);

            for(let i=-1;i<=1;i++){

                let a=angle+i*0.2;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,
                    r:6,
                    homing:true
                });

            }

}
for(let b of enemyBullets){
if(b.homing){

    let angle=Math.atan2(player.y-b.y,player.x-b.x);

    b.vx+=(Math.cos(angle)*0.12);
    b.vy+=(Math.sin(angle)*0.12);

    let speed=Math.hypot(b.vx,b.vy);

    if(speed>0){
        b.vx=b.vx/speed*4;
        b.vy=b.vy/speed*4;
    }
}
}
    }

    else{

        let interval=Math.max(5,24-Math.floor(cycle/50));

        if(frame%interval===0){

            let angle=Math.random()*Math.PI*2;

            for(let i=0;i<5+Math.floor(cycle/30);i++){

                let a=angle+i*Math.PI*2/(5+Math.floor(cycle/30));

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*2.5,
                    vy:Math.sin(a)*2.5,
                    r:5
                });

            }

        }

    }

}

else if(stage===60){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.2)?1320:boss.hp<=Math.floor(boss.maxHp*0.4)?1020:boss.hp<=Math.floor(boss.maxHp*0.6)?900:boss.hp<=Math.floor(boss.maxHp*0.8)?600:300);

    if(cycle<300){
boss.shotRate=8;
        if(frame%25===0){

            let angle=Math.random()*Math.PI*2;

            for(let i=0;i<12;i++){

                let a=angle+i*Math.PI*2/12;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,
                    r:6
                });

            }

        }

    }

    else if(cycle<600){
if(frame%60===0){
boss.shotRate=8;
    boss.shotRate=Math.max(3,boss.shotRate-1);
}

if(frame%boss.shotRate===0){
    for(let j=-1;j<=1;j++){
        let spawnAngle=Math.random()*Math.PI*2;
        let spawnDist=Math.random()*96;
        let x=boss.x+Math.cos(spawnAngle)*spawnDist;
        let y=boss.y+Math.sin(spawnAngle)*spawnDist;
        let base=Math.atan2(player.y-y,player.x-x);
        let angle=base+j*0.25;

        enemyBullets.push({
            x:x,
            y:y,
            vx:Math.cos(angle)*8,
            vy:Math.sin(angle)*8,
            r:5
        });
    }
}

    }

    else if(cycle<900){
boss.shotRate=8;
        if(frame%70===0){

            for(let i=0;i<20;i++){

                let a=i*Math.PI*2/20;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*2.5,
                    vy:Math.sin(a)*2.5,
                    r:8
                });

            }

        }

    }

    else if(cycle<1020){
boss.shotRate=8;
        if(frame%1===0){

            player.controlJitterX=
                (Math.random()<0.5?-1:1)*5;

            player.controlJitterY=
                (Math.random()<0.5?-1:1)*5;

            player.controlJitterTimer=4;

        }

        if(player.controlJitterTimer>0){

            player.x+=
                player.controlJitterX;

            player.y+=
                player.controlJitterY;

            player.controlJitterTimer--;

        }

    }

    else{
if(frame%60===0){
boss.shotRate=8;
    boss.shotRate=Math.max(3,boss.shotRate-1);
}

if(frame%boss.shotRate===0){
    let base=Math.atan2(player.y-boss.y,player.x-boss.x);
    let offset=(Math.random()-0.5)*0.1;

    for(let j=-1;j<=1;j++){
        let angle=base+j*0.25+offset;
        let spawnAngle=Math.random()*Math.PI*2;
        let spawnDist=Math.random()*96;

        enemyBullets.push({
            x:boss.x+Math.cos(spawnAngle)*spawnDist,
            y:boss.y+Math.sin(spawnAngle)*spawnDist,
            vx:Math.cos(angle)*8,
            vy:Math.sin(angle)*8,
            r:5
        });
    }
}

    }

}

else if(stage===60.5){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.5)?600:300);

    if(cycle<300){

        if(frame%20===0){

            let base=
                Math.atan2(
                    player.y-boss.y,
                    player.x-boss.x
                );

            for(let i=-4;i<=4;i++){

                let a=
                    base+
                    i*0.13;

                let speed=
                    3.2+
                    Math.abs(i)*0.25;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*speed,
                    vy:Math.sin(a)*speed,

                    r:7,
                    color:"red"

                });

            }

        }

    }

    else{

        if(frame%45===0){

            let side=frame%90===0?0:canvas.width;

            for(let i=0;i<13;i++){

                enemyBullets.push({
                    x:side,
                    y:canvas.height-i*35,
                    vx:side===0?3.5:-3.5,
                    vy:-1.5,
                    r:6
                });

            }

        }

        if(frame%45===0){

            let side=frame%90===0?canvas.width:0;

            for(let i=0;i<13;i++){

                enemyBullets.push({
                    x:side,
                    y:i*35,
                    vx:side===0?3.5:-3.5,
                    vy:1.5,
                    r:6
                });

            }

        }

    }

}

else if(stage===61){

let cycle=frame%(boss.hp<=Math.floor(boss.maxHp*0.1)?3000:boss.hp<=Math.floor(boss.maxHp*0.2)?2700:boss.hp<=Math.floor(boss.maxHp*0.3)?2400:boss.hp<=Math.floor(boss.maxHp*0.4)?2100:boss.hp<=Math.floor(boss.maxHp*0.5)?1800:boss.hp<=Math.floor(boss.maxHp*0.6)?1500:boss.hp<=Math.floor(boss.maxHp*0.7)?1200:boss.hp<=Math.floor(boss.maxHp*0.8)?900:boss.hp<=Math.floor(boss.maxHp*0.9)?600:300);

    if(cycle<300){

        if(frame%35===0){

            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );

            for(let i=-3;i<=3;i++){

                let a=base+i*0.16;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*3,
                    vy:Math.sin(a)*3,
                    r:5,
                    color:"#25203d"
                });

            }

        }

    }

    else if(cycle<600){

        if(frame%35===0){

            let base=Math.atan2(
                player.y-boss.y,
                player.x-boss.x
            );

            for(let i=-4;i<=4;i++){

                let a=base+i*0.12;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*3.8,
                    vy:Math.sin(a)*3.8,

                    r:5,
                    color:"#25203d"
                });

            }

        }

    }

    // Pattern 3: Abyssal Collapse
    else if(cycle<900){

        if(frame%30===0){

            let side=frame%60===0?0:canvas.width;

            for(let i=0;i<13;i++){

                enemyBullets.push({
                    x:side,
                    y:i*35,
                    vx:side===0?4:-4,
                    vy:(player.y-i*35)*0.006,
                    r:5,
                    color:"#25203d"
                });

            }

        }

    }

    else if(cycle<1200){

        if(frame%25===0){

            for(let i=0;i<12;i++){

                let a=
                    i*Math.PI*2/12+
                    frame*1.35;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*2,
                    vy:Math.sin(a)*2,

                    r:5,
                color:"#25203d"
                });

            }

        }

    }

    else if(cycle<1500){

        if(frame%5===0){

            let a=frame*1.35;

            enemyBullets.push({
                x:boss.x,
                y:boss.y,
                vx:Math.cos(a)*3,
                vy:Math.sin(a)*3,
                r:7,
                color:"#25203d"
            });

        }

    }

    // Pattern 6: Black Hole Fragments
    else if(cycle<1800){

        if(frame%50===0){

            let angle=Math.random()*Math.PI*2;

            for(let i=0;i<24;i++){

                let a=angle+i*Math.PI*2/24;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*(i%2===0?1.8:4.5),
                    vy:Math.sin(a)*(i%2===0?1.8:4.5),
                    r:i%2===0?17:4,
                    color:"#25203d"
                });

            }

        }

    }

    // Pattern 7: Crawling Darkness
    else if(cycle<2100){

        if(frame%35===0){

            let y=Math.random()*canvas.height;

            for(let i=0;i<4;i++){

                enemyBullets.push({
                    x:i%2===0?-10:canvas.width+10,
                    y:y+(i-2)*12,
                    vx:i%2===0?4:-4,
                    vy:0,
                    r:6,
                    color:"#25203d"
                });

            }

        }

    }

    // Pattern 8: Eclipse
    else if(cycle<2400){

        if(frame%75===0){

    if(frame%80===0){

        let spin=frame*0.08;

        for(let i=0;i<10;i++){

            let a=
                spin+
                i*Math.PI*2/10;

            for(let j=0;j<3;j++){

                let speed=
                    2+
                    j;

                enemyBullets.push({

                    x:boss.x,
                    y:boss.y,

                    vx:Math.cos(a)*speed,
                    vy:Math.sin(a)*speed,

                    r:30,
                    color:"#25203d"
                });
}
            }

        }

    }

    }

    // Pattern 9: Dark Pursuit
    else if(cycle<2700){

        if(frame%18===0){

            let angle=Math.atan2(player.y-boss.y,player.x-boss.x);

            for(let i=0;i<3;i++){

                let a=angle+(i-1)*0.28;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*2.5,
                    vy:Math.sin(a)*2.5,
                    r:13,
                    color:"#25203d"
                });

            }

        }

        if(frame%55===0){

            for(let i=0;i<12;i++){

                let a=i*Math.PI/6;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*5,
                    vy:Math.sin(a)*5,
                    r:3,
                    color:"#25203d"
                });

            }

        }

    }

    // Pattern 10: Eternal Night
    else{

        if(frame%45===0){

            let angle=Math.random()*Math.PI*2;

            for(let i=0;i<32;i++){

                let a=angle+i*Math.PI*2/32;

                enemyBullets.push({
                    x:boss.x,
                    y:boss.y,
                    vx:Math.cos(a)*(i%4===0?2:4.5),
                    vy:Math.sin(a)*(i%4===0?2:4.5),
                    r:i%4===0?20:5,
                    color:"#25203d"
                });

            }

        }

        if(frame%100===0){

            let x=Math.random()*canvas.width;

            for(let i=0;i<7;i++){

                enemyBullets.push({
                    x:x+(i-3)*18,
                    y:-20,
                    vx:0,
                    vy:6,
                    r:15,
                    color:"#25203d"
                });

            }

        }

    }

}

}
