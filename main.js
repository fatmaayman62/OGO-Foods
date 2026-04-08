try {
  let response;
  let index = 0;
  let btn_sear = document.querySelector("#search_btn_click");
  let sear = document.querySelector("#search");
  let content = document.querySelector(".content");
  let slides = document.querySelector(".slides");
  let timerr = null;
  //*******************************funtion to prepare data from api*******************************
  async function getData() {
    var myHttp = await fetch(
      "https://forkify-api.herokuapp.com/api/search?q=chicken"
    );
    response = await myHttp.json();
    displayData(response.recipes);

    console.log(response);
  }
  getData();

  //end

  //*******************************funtion to display all products from api*******************************
  function displayData(arr) {
    for (var i = 0; i < arr.length; i++) {
      var box = document.createElement("div");
      box.className = "box";
      var img = document.createElement("img");
      var title = document.createElement("h3");

      img.src = arr[i].image_url;
      title.textContent = arr[i].title.split(" ").slice(0, 2).join(" ");

      box.appendChild(img);
      box.appendChild(title);
      content.appendChild(box);
    }
    arr_data();
  }
  //end

  //*******************************function when you click on any image it will diplay in slider*******************************

  function arr_data() {
    let cont = Array.from(document.querySelectorAll(".content .box img"));
    console.log(cont);
    for (let n = 0; n < cont.length; n++) {
      cont[n].addEventListener("click", (e) => {
        e.stopPropagation();
        index = n;
        document.querySelector(".slider").style.display = "flex";
        displayImageInSlider();
      });
    }
  }
  //end

  function displayImageInSlider() {
    document.querySelector("#img_id").src = response.recipes[index].image_url;
    document.querySelector("#par").textContent = response.recipes[index].title
      .split(" ")
      .slice(0, 2)
      .join(" ");
  }

  //*******************************function to play slider each 2s*******************************
  function startplayer(speed) {
    if (!timerr) {
      timerr = setInterval(() => {
        if (index == response.recipes.length - 1) {
          index = 0;
        }
        displayImageInSlider();
        index++;
      }, 2000 * speed);
    }
  }
  //end

  //*******************************function clear set interval*******************************
  function clear_interva() {
    clearInterval(timerr);
    timerr = null;
  }
  //end

  //*******************************function to change variable speed to use in each function*******************************
  function changeSpeedSlider(speed) {
    clear_interva();
    startplayer(speed);
  }
  //end

  //*******************************btn fast*0.5 in slider*******************************
  document.querySelector("#fast_1").addEventListener("click", (e) => {
    e.stopPropagation();
    changeSpeedSlider(1.5);
  });
  //end

  //*******************************btn fast*2 in slider*******************************
  document.querySelector("#fast_2").addEventListener("click", (e) => {
    e.stopPropagation();
    changeSpeedSlider(0.5);
  });
  //end

  //*******************************btn fast*3 in slider*******************************
  document.querySelector("#fast_3").addEventListener("click", (e) => {
    e.stopPropagation();
    changeSpeedSlider(0.2);
  });
  //end

  //*******************************btn player in slider*******************************
  document.querySelector("#play").addEventListener("click", (e) => {
    e.stopPropagation();
    changeSpeedSlider(1);
  });
  //end

  //*******************************btn stop in slider*******************************
  document.querySelector("#stop").addEventListener("click", (e) => {
    e.stopPropagation();

    clear_interva();
  });
  //end

  //*******************************btn prev in slider*******************************

  document.querySelector("#prev").addEventListener("click", (e) => {
    e.stopPropagation();
    clear_interva();

    index == 0 ? (index = response.recipes.length--) : index--;

    displayImageInSlider();
  });
  //end

  //*******************************btn next in slider*******************************
  document.querySelector("#next").addEventListener("click", (e) => {
    e.stopPropagation();
    clear_interva();
    index == response.recipes.length - 1 ? (index = 0) : index++;
    displayImageInSlider();
  });
  //end

  //*******************************function when you click in every place will hidden slider*******************************
  document.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!document.querySelector(".slides").contains(e.target)) {
      document.querySelector(".slider").style.display = "none";
    }
  });
  //end

  //*******************************search input on products*******************************
  btn_sear.addEventListener("click", (e) => {
    e.stopPropagation();
    document.querySelectorAll(".content .box").forEach((item) => {
      item.remove();
    });
    let content_search = [];
    for (let k = 0; k < response.recipes.length; k++) {
      let str = response.recipes[k].title
        .split(" ")
        .slice(0, 2)
        .join(" ")
        .toLowerCase();
      if (str.includes(sear.value.toLowerCase())) {
        content_search.push(response.recipes[k]);
      }
    }
    displayData(content_search);
  });
  //end
} catch (e) {
  //https://forkify-api.herokuapp.com/api/search?q=chicken
  console.error(e);
  //
}
