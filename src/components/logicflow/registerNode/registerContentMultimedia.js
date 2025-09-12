import Vue from 'vue'
import ContentMultimedia from './view/base/node.vue'
import { initNodeSize } from './base/nodeSize'
export default function registerContentMultimedia(lf) {
  lf.register('content_multimedia', ({ HtmlNode, HtmlNodeModel }) => {
    class ContentMultimediaNode extends HtmlNode {
      setHtml(rootEl) {
            const { model } = this.props
        const { properties } = this.props.model;
        const el = document.createElement('div');
        rootEl.innerHTML = '';
        rootEl.appendChild(el);
        const Profile = Vue.extend({
          render: function (h) {
            return h(ContentMultimedia, {
              props: {
                ...properties,
                 id: model.id
              },
              on: {
                'select-button': (type) => {
                  console.log('select-button', type)
                }
              }
            })
          }
        })
        new Profile().$mount(el)
      }
    }
    class ContentMultimediaNodeModel extends HtmlNodeModel {
      initNodeData(data) {
        super.initNodeData(data)
        this.text.editable = false
        const { width, height, anchorsOffset } = initNodeSize()
        this.width = width
        this.height = height
        this.anchorsOffset = anchorsOffset
      }

      getConnectedTargetRules() {
        const rules = super.getConnectedTargetRules()
        const notAsTarget = {
          message: '不能自己连接自己',
          validate: (source, target) => {
            const rus = source.id != target.id;
            return rus
          }
        }

        rules.push(notAsTarget)
        return rules
      }
    }
    return {
      view: ContentMultimediaNode,
      model: ContentMultimediaNodeModel
    }
  })
}
