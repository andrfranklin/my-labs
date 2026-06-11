# Freezing API POC

POC em NestJS para mostrar uma situação comum em APIs Node.js: uma tarefa CPU-bound bloqueia o event loop e faz ate endpoints simples pararem de responder.

## Demo

- `GET /` responde imediatamente.
- `GET /blocking` executa um loop pesado na thread principal.
- `GET /non-blocking` executa o mesmo loop em um Worker Thread.

Enquanto `/blocking` esta rodando, chamar `/` fica travado porque a thread principal esta ocupada. Enquanto `/non-blocking` esta rodando, `/` continua respondendo porque o trabalho pesado saiu do event loop principal.

## Rodando

```bash
npm install
npm run start:dev
```

## Teste manual

Em um terminal, dispare a tarefa bloqueante:

```bash
curl http://localhost:3000/blocking
```

Antes dela terminar, tente chamar o endpoint raiz em outro terminal:

```bash
curl http://localhost:3000/
```

Agora compare com a versão usando Worker Thread:

```bash
curl http://localhost:3000/non-blocking
```

E, enquanto ela roda, chame novamente:

```bash
curl http://localhost:3000/
```

## Ponto principal

`async/await` nao transforma trabalho CPU-bound em nao bloqueante. Ele ajuda quando voce esta esperando I/O, como banco, rede ou arquivo. Se o código ocupa a CPU por muito tempo na thread principal, sua API Node pode congelar mesmo sem nenhum `while (true)`.

## Nota

Worker Threads podem ajudar em tarefas CPU-bound, mas criar um Worker por request também tem custo. Em produção, normalmente vale controlar concorrência com fila, pool de Workers ou jogar esse processamento para outro serviço.

## [ENG]

# Freezing API POC

POC in NestJS to demonstrate a common situation in Node.js APIs: a CPU-bound task blocks the event loop and can even make simple endpoints stop responding.

## Demo

- `GET /` responds immediately.
- `GET /blocking` runs a heavy loop on the main thread.
- `GET /non-blocking` runs the same loop in a Worker Thread.

While `/blocking` is running, calling `/` gets stuck because the main thread is busy. While `/non-blocking` is running, `/` keeps responding because the heavy work ran off the main event loop.

## Running

```bash
npm install
npm run start:dev
```

## Manual test

In one terminal, start the blocking task:

```bash
curl http://localhost:3000/blocking
```

Before it finishes, try calling the root endpoint in another terminal:

```bash
curl http://localhost:3000/
```

Now compare with the Worker Thread version:

```bash
curl http://localhost:3000/non-blocking
```

And while it runs, call again:

```bash
curl http://localhost:3000/
```

## Main point

`async/await` does not turn CPU-bound work into non-blocking. It helps when you're waiting for I/O like databases, network or files. If code occupies the CPU for a long time on the main thread, your Node API can freeze even without any `while (true)`.

## Note

Worker Threads can help with CPU-bound tasks, but creating a Worker per request also has a cost. In production it's usually better to control concurrency with a queue, a pool of Workers, or offload the processing to another service.
