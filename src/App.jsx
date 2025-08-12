import Total from "./molecules/Total"

function App() {
  return (
    <>
      {/* <div className="bg-blue-300">테스트</div>
      <h1 className="text-orange-400 text-3xl font-bold underline">안녕하세요</h1>
      <div className="w-10 h-10 rounded-full bg-blue-400"></div>
      <div className="w-14 h-14 rounded-full bg-green-400"></div>
      <div className="bg-orange-400 sm:bg-blue-500 lg:bg-green-500">테스트</div> */}
      
      <main className="bg-slate-200 h-screen flex justify-center items-center">
        <section className="container mx-auto flex flex-col gap-4 justify-center items-center text-center">
          <Total />
        </section>
      </main>
      
    </>
  )
}

export default App
