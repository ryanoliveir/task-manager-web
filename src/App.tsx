import Logo from "./assets/Logo.png";
// import Clipboard from "./assets/Clipboard.png";
import { CirclePlus, ClipboardList, Trash2, Check } from "lucide-react";

function App() {
  const hasTasks = true;

  return (
    <>
      <div className="min-h-screen bg-gray-600 text-white">
        <div className="h-52 bg-gray-700 flex items-center justify-center">
          <img src={Logo} alt="Logo" />
        </div>

        {/* <div className="flex flex-col gap-16"> */}
        <div className="flex flex-col w-full max-w-184 mx-auto gap-16 px-4 -mt-7">
          <div className="flex items-center justify-center w-full gap-2">
            <input
              className="bg-gray-500 w-full h-14 rounded-lg placeholder:text-gray-300 p-4 border border-gray-700 placeholder:text-base"
              placeholder="Adicione uma nova tarefa"
              type="text"
            />
            <button className="flex rounded-lg items-center gap-2 h-14 justify-center font-bold text-sm bg-blue-dark px-4 text-white">
              <span>Criar</span>
              <CirclePlus
                height={16}
                width={16}
                strokeWidth={2.5}
                className="translate-y-px"
              />
            </button>
          </div>

          <div className="flex flex-col w-full gap-6 ">
            <div className="flex justify-between">
              <div className="flex gap-2 items-center">
                <p className="font-bold text-blue">Tarefas Criadas</p>
                <span className="bg-gray-400  text-center rounded-full text-xs px-2 py-0.5 font-bold w-6.25 h-4.75 translate-y-px">
                  0
                </span>
              </div>
              <div className="flex gap-2 items-center">
                <p className="font-bold text-purple">Concluidas</p>
                <span className="bg-gray-400  translate-y-px text-center rounded-full text-xs px-2 py-0.5 font-bold w-6.25 h-4.75">
                  0
                </span>
              </div>
            </div>
            {hasTasks ? (
              <div className=" text-gray-100 flex flex-col gap-3  ">
                <div className="flex bg-gray-500 p-4  rounded-lg gap-3 w-full items-start ">
                  <div className="h-4.5 w-4.5 shrink-0 bg-gray-500 rounded-full border-2 border-blue mt-1"></div>
                  <p className="text-sm flex-1 min-w-0 overflow-hidden text-wrap">
                    Agendar reunião com o time de design para revisar os
                    componentes do projeto todo e alinhar as próximas entregas
                  </p>
                  <Trash2 className="mt-1 text-gray-300 shrink-0" size={16} />
                </div>

                <div className="flex bg-gray-500 p-4  rounded-lg gap-3 w-full items-start ">
                  <div className="h-4.5 w-4.5 shrink-0 bg-gray-500 rounded-full border-2 border-blue mt-1"></div>
                  <p className="text-sm flex-1 min-w-0 overflow-hidden text-wrap">
                    Atualizar o README do repositório com as instruções de
                    instalação e configuração do ambiente de desenvolvimento.
                  </p>
                  <Trash2 className="mt-1 text-gray-300 shrink-0" size={16} />
                </div>

                <div className="flex bg-gray-500 p-4  rounded-lg gap-3 w-full items-start ">
                  <div className="h-4.5 w-4.5 shrink-0 bg-gray-500 rounded-full border-2 border-blue mt-1"></div>
                  <p className="text-sm flex-1 min-w-0 overflow-hidden text-wrap">
                    Atualizar o README do repositório com as instruções de
                    instalação e configuração do ambiente de desenvolvimento
                  </p>
                  <Trash2 className="mt-1 text-gray-300 shrink-0" size={16} />
                </div>

                <div className="flex bg-gray-500 p-4  rounded-lg gap-3 w-full items-start ">
                  <div className="h-4.5 w-4.5 shrink-0  rounded-full border-2 border-purple bg-purple mt-1 flex items-center justify-center">
                    <Check className="text-gray-100" size={14} />
                  </div>
                  <p className="text-sm  line-through flex-1 min-w-0 overflow-hidden text-wrap text-gray-300">
                    Atualizar o README do repositório com as instruções de
                    instalação e configuração do ambiente de desenvolvimento
                  </p>
                  <Trash2 className="mt-1 text-gray-300 shrink-0" size={16} />
                </div>

                <div className="flex bg-gray-500 p-4  rounded-lg gap-3 w-full items-start ">
                  <div className="h-4.5 w-4.5 shrink-0  rounded-full border-2 border-purple bg-purple mt-1 flex items-center justify-center">
                    <Check className="text-gray-100" size={14} />
                  </div>
                  <p className="text-sm  line-through flex-1 min-w-0 overflow-hidden text-wrap text-gray-300">
                    Atualizar o README do repositório com as instruções de
                    instalação e configuração do ambiente de desenvolvimento
                  </p>
                  <Trash2 className="mt-1 text-gray-300 shrink-0" size={16} />
                </div>

                <div className="flex bg-gray-500 p-4  rounded-lg gap-3 w-full items-start ">
                  <div className="h-4.5 w-4.5 shrink-0  rounded-full border-2 border-purple bg-purple mt-1 flex items-center justify-center">
                    <Check className="text-gray-100" size={14} />
                  </div>
                  <p className="text-sm  line-through flex-1 min-w-0 overflow-hidden text-wrap text-gray-300">
                    Atualizar o README do repositório com as instruções de
                    instalação e configuração do ambiente de desenvolvimento
                  </p>
                  <Trash2 className="mt-1 text-gray-300 shrink-0" size={16} />
                </div>
              </div>
            ) : (
              <div className="text-gray-300 w-full  text-center flex flex-col items-center px-6 py-16 gap-4 border-t border-gray-400 rounded">
                <ClipboardList
                  width={56}
                  height={56}
                  className="text-gray-500"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="font-bold">
                    Você ainda não tem tarefas cadastradas
                  </p>
                  <span>Crie tarefas e organize seus itens a fazer</span>
                </div>
              </div>
            )}
          </div>
        </div>
        {/* </div> */}
      </div>
    </>
  );
}

export default App;
