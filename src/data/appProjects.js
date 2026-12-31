/*
 * Portfólio de aplicativos. Imagens originais em src/assets/Apps/<pasta>;
 * rode `py scripts/optimize_site_images.py` para gerar as versões WebP.
 * Os vídeos são carregados apenas quando o visitante inicia a reprodução. São cópias
 * comprimidas dos originais; para trocar um deles:
 *   ffmpeg -i <original> -vf "scale='min(720,iw)':-2" -c:v libx264 -crf 28 -pix_fmt yuv420p \
 *     -c:a copy -movflags +faststart src/assets/apps-web/<pasta>/video.mp4
 */
import { collectImages } from './projectImages.js'
import psyRpgVideo from '../assets/apps-web/PSYRPG/video.mp4?url'
import joanaliaVideo from '../assets/apps-web/Joanalia/video.mp4?url'

const appProjectList = [
  {
    id: 'psyrpg',
    name: 'PsyRPG',
    folder: 'PSYRPG',
    category: 'Gamificação de rotinas',
    summary:
      'Missões personalizadas, moedas virtuais e integração com o Google Calendar para tornar a rotina mais motivadora e recompensadora.',
    description: [
      'O PsyRPG é um aplicativo de gamificação de rotinas que transforma tarefas do dia a dia em uma experiência envolvente.',
      'Nele, o usuário cria missões personalizadas — como estudar, fazer exercícios ou meditar — e, ao completá-las, ganha moedas virtuais que podem ser usadas dentro do app para comprar itens simbólicos ou recompensas.',
      'Além do sistema de recompensas, o PsyRPG se conecta diretamente ao Google Calendar: toda missão criada no app é automaticamente adicionada à agenda do usuário, promovendo organização e engajamento contínuo.',
      'O objetivo é aumentar a motivação e o comprometimento com as rotinas diárias, tornando o progresso pessoal mais divertido, visual e recompensador.',
    ],
    features: [
      'Criação de missões personalizadas',
      'Moedas virtuais ao completar tarefas',
      'Compra de itens simbólicos e recompensas',
      'Integração com o Google Calendar',
      'Missões adicionadas automaticamente à agenda',
      'Gamificação do progresso pessoal',
    ],
    video: psyRpgVideo,
  },
  {
    id: 'joanalia-warren',
    name: 'Joanalia Warren',
    folder: 'Joanalia',
    category: 'Cursos e desenvolvimento pessoal',
    summary:
      'Cursos, conteúdos e métodos de Joanalia Warren em um aplicativo para aprender, revisitar aulas e desenvolver o autoconhecimento no próprio ritmo.',
    description: [
      'O Joanalia Warren é um aplicativo voltado ao desenvolvimento pessoal, autoconhecimento e transformação individual, que reúne em uma única plataforma os cursos, conteúdos e métodos desenvolvidos por Joanalia Warren.',
      'Nele, o usuário pode explorar o catálogo de cursos disponíveis, conhecer suas propostas, adquirir conteúdos exclusivos e acessar as aulas diretamente pelo aplicativo, de forma prática e intuitiva.',
      'A plataforma proporciona uma experiência de aprendizado personalizada, permitindo que os usuários acompanhem os conteúdos no próprio ritmo, revisitem as aulas e incorporem novos conhecimentos à sua rotina.',
      'O objetivo é centralizar a comercialização e a distribuição dos cursos de Joanalia Warren em um ambiente digital próprio, fortalecendo a conexão com seu público e proporcionando uma experiência de aprendizado acessível, organizada e envolvente.',
    ],
    features: [
      'Catálogo de cursos e conteúdos',
      'Apresentação das propostas de cada curso',
      'Aquisição de conteúdos exclusivos',
      'Acesso às aulas pelo aplicativo',
      'Aprendizado no próprio ritmo',
      'Revisão de aulas a qualquer momento',
    ],
    video: joanaliaVideo,
  },
]

const files = import.meta.glob('../assets/apps-web/**/*.{webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const appProjects = appProjectList.map((project, index) => ({
  ...project,
  number: String(index + 1).padStart(2, '0'),
  ...collectImages(files, '../assets/apps-web/', project.folder),
}))

export const findAppProject = (id) => appProjects.find((project) => project.id === id)
export const appProjectPath = (id) => `/servicos/aplicativos/${id}`
