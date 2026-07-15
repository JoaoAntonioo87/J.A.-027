const tabs = Array.from(document.querySelectorAll(".tab"));
tabs.forEach((t) => t.addEventListener("click", () => showContent(event)));

const contentP = document.querySelector(".content");

function showContent(e) {
  tabs.forEach((t) => t.classList.remove("active"));
  e.target.classList.toggle("active");
  console.log(e.target.dataset.tab);

  switch (e.target.dataset.tab) {
    case "primeira":
      contentP.innerText =
        "Aba 01: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut tempus tempus gravida. Praesent sed ultricies tellus, nec elementum arcu. In et nulla massa. In nec commodo tortor, sit amet fermentum neque. Curabitur feugiat sapien arcu, id semper mi sodales vitae. Duis eu nunc massa. Pellentesque non tortor eros. Praesent nec laoreet nisi. Duis bibendum ante eu dui iaculis tempus. Vestibulum suscipit nulla justo, ut ullamcorper nisl finibus eu. Donec nibh quam, dictum in dapibus eget, pretium eu purus. Donec faucibus feugiat urna, nec fringilla justo auctor id. Donec ac libero sit amet erat accumsan dignissim. Curabitur sagittis dolor a nibh placerat, a rutrum dolor vestibulum.";
      break;
    case "segunda":
      contentP.innerText =
        "Aba 02: Fusce vitae diam a nibh sagittis pharetra vel non dui. In erat purus, porttitor nec lacinia at, mattis ac dolor. Nunc facilisis, nulla non tempus posuere, risus tellus vestibulum elit, non laoreet felis urna et ante. Nunc mollis dapibus facilisis. Sed bibendum iaculis eros ut elementum. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Vivamus vitae ligula tincidunt, rhoncus purus quis, molestie leo. Pellentesque tempor id ipsum a malesuada. Praesent bibendum porta neque, sit amet rhoncus dolor iaculis sed. Pellentesque mi urna, congue vel congue a, mattis ac erat. Integer imperdiet felis eget tellus interdum, sed varius leo consequat.";
      break;

    case "terceira":
      contentP.innerText =
        "Aba 03: Nunc eget condimentum tellus. Suspendisse tristique nunc velit, eget pharetra nibh bibendum quis. Etiam porta sit amet urna vitae dapibus. Pellentesque in mi rhoncus, gravida ligula eu, blandit justo. Maecenas eget lectus sed augue vulputate interdum. Pellentesque vitae sapien et leo vehicula eleifend. Phasellus et lacus vitae velit aliquam iaculis id sit amet nibh. Nullam pulvinar a elit sit amet finibus. Donec efficitur ligula eu felis ullamcorper aliquet. Nunc ac felis diam. Sed fringilla ipsum et diam tincidunt, nec semper nunc tristique. Mauris eget enim justo.";
      break;

    case "quarta":
      contentP.innerText =
        "Aba 04: Maecenas non elit scelerisque odio vulputate vulputate. Praesent tincidunt aliquam risus vel venenatis. In tincidunt neque sit amet nunc finibus, eu dignissim neque commodo. Fusce fermentum felis arcu, vel suscipit leo tempus eu. Ut in eleifend erat, vitae mattis nisl. Ut venenatis arcu vitae ante finibus tincidunt. Vivamus mattis, urna eu tincidunt aliquam, orci libero sagittis orci, a iaculis tortor enim non nunc. Suspendisse vehicula a quam suscipit tristique. Proin sed quam hendrerit, volutpat nulla sit amet, venenatis lectus. Cras facilisis, tellus vitae porttitor consectetur, lacus urna porta eros, ac consectetur tellus dolor et sapien. Phasellus mollis ornare lectus, sit amet molestie lorem mattis non. Duis elementum lorem enim, sed consectetur arcu congue eu. Mauris quis mi ut lorem hendrerit feugiat vel id ex.";
      break;

    default:
      contentP.innerText = "Erro aqui, isto não deveria estar aparecendo";
  }
}
