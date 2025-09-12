import Vue from 'vue'
import ContentVideo from './view/base/node.vue'
import { initNodeSize } from './base/nodeSize'
export default function registerContentVideo(lf) {
  lf.register('content_video', ({ HtmlNode, HtmlNodeModel }) => {
    class ContentVideoNode extends HtmlNode {
      setHtml(rootEl) {
            const { model } = this.props
        const { properties } = this.props.model;
        const el = document.createElement('div');
        rootEl.innerHTML = '';
        rootEl.appendChild(el);
        const Profile = Vue.extend({
          render: function (h) {
            return h(ContentVideo, {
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
    class ContentVideoNodeModel extends HtmlNodeModel {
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
      view: ContentVideoNode,
      model: ContentVideoNodeModel
    }
  })
}
